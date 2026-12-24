import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  Users,
  MessageSquare,
  CheckCircle2,
  XCircle,
  Loader2,
  AlertCircle,
  Heart,
  Send,
} from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import { supabase, isSupabaseConfigured, formatRsvpError } from '../lib/supabaseClient';
import { FortIllustration, GoldDivider, RoyalKalash } from './RoyalOrnaments';

const SUBMITTED_NAMES_KEY = 'sharvil_sayli_rsvp_names';

function getSubmittedNames() {
  try {
    const raw = localStorage.getItem(SUBMITTED_NAMES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function markNameSubmitted(name) {
  try {
    const normalized = name.trim().toLowerCase();
    const existing = getSubmittedNames();
    if (!existing.includes(normalized)) {
      localStorage.setItem(SUBMITTED_NAMES_KEY, JSON.stringify([...existing, normalized]));
    }
  } catch {
    // ignore storage errors
  }
}

export function RsvpSection() {
  const [formData, setFormData] = useState({
    guest_name: '',
    number_of_guests: 2,
    attendance_status: 'attending',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState(null);

  const validate = () => {
    const nextErrors = {};
    const nameTrimmed = formData.guest_name.trim();
    const count = Number(formData.number_of_guests);

    if (nameTrimmed.length < 2) {
      nextErrors.guest_name = 'Please enter your full name (at least 2 characters).';
    }
    if (Number.isNaN(count) || count < 1 || count > 20) {
      nextErrors.number_of_guests = 'Guest count must be between 1 and 20.';
    }
    if (!['attending', 'not_attending'].includes(formData.attendance_status)) {
      nextErrors.attendance_status = 'Please choose your attendance status.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
    if (submitError) setSubmitError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    if (!validate()) return;

    const normalizedName = formData.guest_name.trim().toLowerCase();
    const localSubmitted = getSubmittedNames();

    if (!isSupabaseConfigured) {
      setSubmitError(
        'RSVP database is not connected yet. Please configure VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your environment file to enable live submissions.'
      );
      return;
    }

    if (localSubmitted.includes(normalizedName)) {
      setSubmitError(
        'It looks like an RSVP under this name was already submitted from this device. Thank you!'
      );
      return;
    }

    setSubmitting(true);
    setSubmitError('');

    const payload = {
      guest_name: formData.guest_name.trim(),
      number_of_guests:
        formData.attendance_status === 'attending' ? Number(formData.number_of_guests) : 1,
      attendance_status: formData.attendance_status,
      message: formData.message.trim() || null,
    };

    try {
      const { error } = await supabase.from('engagement_rsvps').insert([payload]);

      if (error) {
        setSubmitError(formatRsvpError(error));
        return;
      }

      markNameSubmitted(formData.guest_name);
      setSubmittedRecord(payload);
      setFormData({
        guest_name: '',
        number_of_guests: 2,
        attendance_status: 'attending',
        message: '',
      });
    } catch (err) {
      setSubmitError(formatRsvpError(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="rsvp"
      className="peshwai-paper relative scroll-mt-20 overflow-hidden py-16 sm:py-24"
    >
      {/* Decorative Royal Kalash (Left) */}
      <div className="pointer-events-none absolute bottom-6 left-4 hidden lg:block xl:left-10">
        <RoyalKalash className="h-36 w-28 opacity-90 drop-shadow-md" />
      </div>

      {/* Decorative Sahyadri Fort Silhouette (Right) */}
      <div className="pointer-events-none absolute right-0 bottom-0 hidden opacity-70 lg:block">
        <FortIllustration className="h-44 w-96" fill="#641D2B" accent="#D4AF65" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Intro */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.7 }}
            className="text-center lg:col-span-5 lg:text-left"
          >
            <span className="inline-flex items-center gap-2 font-[var(--font-display)] text-[11px] font-semibold tracking-[0.26em] text-[#B08B42] uppercase">
              <Heart className="h-3.5 w-3.5 fill-[#641D2B]/15 text-[#641D2B]" />
              <span>RSVP</span>
            </span>

            <h2 className="mt-2 font-[var(--font-marathi-display)] text-3xl text-[#641D2B] sm:text-4xl lg:text-[42px]">
              आपली उपस्थिती कळवा
            </h2>
            <p className="mt-1 font-[var(--font-serif)] text-xl font-medium text-[#183D2B] italic sm:text-2xl">
              Please Confirm Your Presence
            </p>
            <GoldDivider className="mx-auto my-4 h-5 w-44 lg:mx-0" />

            <p className="mx-auto max-w-md font-[var(--font-serif)] text-lg leading-relaxed text-[#4F2D2A] lg:mx-0">
              Your presence will make our celebration more special! Kindly confirm your attendance so
              we can welcome you warmly.
            </p>

            <div className="mt-6 hidden flex-col gap-1.5 text-sm text-[#6C4D46] lg:flex">
              <p className="font-medium text-[#641D2B]">
                {eventConfig.schedule.displayDateShort} • {eventConfig.schedule.displayTime}
              </p>
              <p>{eventConfig.venue.areaLabel}</p>
            </div>
          </motion.div>

          {/* Right Form Card (No Contact Number) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <div className="gold-border-frame rounded-3xl bg-[#FFF9EF]/95 p-6 shadow-[0_20px_50px_-20px_rgba(74,19,30,0.3)] backdrop-blur-xs sm:p-8 lg:p-10">
              <AnimatePresence mode="wait">
                {submittedRecord ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    className="py-8 text-center"
                  >
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#D4AF65] bg-[#183D2B] text-[#F1D899] shadow-lg">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <h3 className="mt-5 font-[var(--font-display)] text-2xl font-semibold text-[#641D2B] sm:text-3xl">
                      Thank You, {submittedRecord.guest_name}!
                    </h3>
                    <GoldDivider className="mx-auto my-4 h-4 w-36" />
                    <p className="mx-auto max-w-md text-sm leading-relaxed text-[#5A3B38]">
                      {submittedRecord.attendance_status === 'attending'
                        ? `Your RSVP for ${submittedRecord.number_of_guests} ${
                            submittedRecord.number_of_guests === 1 ? 'guest' : 'guests'
                          } has been joyfully recorded. We cannot wait to celebrate with you on 27 December 2026!`
                        : 'Thank you for letting us know. We will truly miss your presence and cherish your warm wishes.'}
                    </p>

                    <button
                      type="button"
                      onClick={() => setSubmittedRecord(null)}
                      className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#641D2B]/40 bg-transparent px-6 py-2.5 text-xs font-semibold tracking-[0.16em] text-[#641D2B] uppercase transition hover:bg-[#641D2B] hover:text-[#FFF4DF]"
                    >
                      Submit Another Response
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    {/* Guest Full Name & Number of Guests */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-12">
                      <div className="sm:col-span-7">
                        <label
                          htmlFor="rsvp-name"
                          className="mb-1.5 block text-xs font-semibold tracking-[0.14em] text-[#641D2B] uppercase"
                        >
                          Your Name <span className="text-[#9E2438]">*</span>
                        </label>
                        <div className="relative">
                          <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#B08B42]" />
                          <input
                            id="rsvp-name"
                            type="text"
                            value={formData.guest_name}
                            onChange={(e) => handleChange('guest_name', e.target.value)}
                            placeholder="Enter your full name"
                            autoComplete="name"
                            className={`w-full rounded-xl border bg-[#FFFDF8] py-3 pr-4 pl-10 text-sm text-[#3E1C22] placeholder-[#A48B7E] transition outline-none focus:ring-2 ${
                              errors.guest_name
                                ? 'border-red-500 focus:ring-red-200'
                                : 'border-[#D4AF65]/60 focus:border-[#641D2B] focus:ring-[#D4AF65]/35'
                            }`}
                          />
                        </div>
                        {errors.guest_name && (
                          <p className="mt-1 text-xs text-red-700">{errors.guest_name}</p>
                        )}
                      </div>

                      <div className="sm:col-span-5">
                        <label
                          htmlFor="rsvp-guests"
                          className="mb-1.5 block text-xs font-semibold tracking-[0.14em] text-[#641D2B] uppercase"
                        >
                          Number of Guests <span className="text-[#9E2438]">*</span>
                        </label>
                        <div className="relative">
                          <Users className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#B08B42]" />
                          <input
                            id="rsvp-guests"
                            type="number"
                            min={1}
                            max={20}
                            disabled={formData.attendance_status === 'not_attending'}
                            value={
                              formData.attendance_status === 'not_attending'
                                ? 1
                                : formData.number_of_guests
                            }
                            onChange={(e) => handleChange('number_of_guests', e.target.value)}
                            className={`w-full rounded-xl border bg-[#FFFDF8] py-3 pr-4 pl-10 text-sm text-[#3E1C22] transition outline-none focus:ring-2 disabled:opacity-55 ${
                              errors.number_of_guests
                                ? 'border-red-500 focus:ring-red-200'
                                : 'border-[#D4AF65]/60 focus:border-[#641D2B] focus:ring-[#D4AF65]/35'
                            }`}
                          />
                        </div>
                        {errors.number_of_guests && (
                          <p className="mt-1 text-xs text-red-700">{errors.number_of_guests}</p>
                        )}
                      </div>
                    </div>

                    {/* Attendance Toggle Cards */}
                    <div>
                      <span className="mb-2 block text-xs font-semibold tracking-[0.14em] text-[#641D2B] uppercase">
                        Will You Attend? <span className="text-[#9E2438]">*</span>
                      </span>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <button
                          type="button"
                          onClick={() => handleChange('attendance_status', 'attending')}
                          className={`flex cursor-pointer items-center justify-center gap-2.5 rounded-xl border-2 px-4 py-3 text-sm font-semibold transition ${
                            formData.attendance_status === 'attending'
                              ? 'border-[#183D2B] bg-[#183D2B] text-[#FFF4DF] shadow-md'
                              : 'border-[#D4AF65]/50 bg-[#FFFDF8] text-[#5C3D39] hover:border-[#183D2B]/60'
                          }`}
                        >
                          <CheckCircle2
                            className={`h-4 w-4 ${
                              formData.attendance_status === 'attending'
                                ? 'text-[#F1D899]'
                                : 'text-[#183D2B]/60'
                            }`}
                          />
                          <span>Attending</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleChange('attendance_status', 'not_attending')}
                          className={`flex cursor-pointer items-center justify-center gap-2.5 rounded-xl border-2 px-4 py-3 text-sm font-semibold transition ${
                            formData.attendance_status === 'not_attending'
                              ? 'border-[#641D2B] bg-[#641D2B] text-[#FFF4DF] shadow-md'
                              : 'border-[#D4AF65]/50 bg-[#FFFDF8] text-[#5C3D39] hover:border-[#641D2B]/60'
                          }`}
                        >
                          <XCircle
                            className={`h-4 w-4 ${
                              formData.attendance_status === 'not_attending'
                                ? 'text-[#F1D899]'
                                : 'text-[#641D2B]/60'
                            }`}
                          />
                          <span>Not Attending</span>
                        </button>
                      </div>
                    </div>

                    {/* Optional Message */}
                    <div>
                      <label
                        htmlFor="rsvp-message"
                        className="mb-1.5 block text-xs font-semibold tracking-[0.14em] text-[#641D2B] uppercase"
                      >
                        Optional Blessings / Message
                      </label>
                      <div className="relative">
                        <MessageSquare className="pointer-events-none absolute top-3.5 left-3.5 h-4 w-4 text-[#B08B42]" />
                        <textarea
                          id="rsvp-message"
                          rows={3}
                          maxLength={600}
                          value={formData.message}
                          onChange={(e) => handleChange('message', e.target.value)}
                          placeholder="Share your wishes or any notes for the family..."
                          className="w-full resize-none rounded-xl border border-[#D4AF65]/60 bg-[#FFFDF8] py-3 pr-4 pl-10 text-sm text-[#3E1C22] placeholder-[#A48B7E] transition outline-none focus:border-[#641D2B] focus:ring-2 focus:ring-[#D4AF65]/35"
                        />
                      </div>
                    </div>

                    {/* Friendly Error Banner */}
                    {submitError && (
                      <div
                        role="alert"
                        className="flex items-start gap-2.5 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-xs leading-relaxed text-red-800"
                      >
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                        <span>{submitError}</span>
                      </div>
                    )}

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={submitting}
                      className="group relative flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full border border-[#D4AF65] bg-[#641D2B] px-7 py-3.5 text-sm font-semibold tracking-[0.16em] text-[#FFF4DF] uppercase shadow-[0_14px_30px_-10px_rgba(100,29,43,0.65)] transition hover:bg-[#4A131E] disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin text-[#F1D899]" />
                          <span>Confirming...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4 text-[#F1D899] transition-transform group-hover:translate-x-0.5" />
                          <span>Confirm Attendance</span>
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
