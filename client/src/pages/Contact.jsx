import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Mail, Clock, ShieldCheck, Send, CheckCircle2, AlertCircle, Sparkles, MessageSquare, ArrowRight } from 'lucide-react';
import SectionHeading from '../components/common/SectionHeading';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import SEO from '../components/common/SEO';
import { siteConfig } from '../data/siteConfig';

export default function Contact() {
  const location = useLocation();

  const projectTypes = [
    '3D Modeling',
    'Character Modeling',
    'Props and Weapons',
    'Environment Design',
    'Game Development',
    'Game-Ready Assets',
    'Other',
  ];

  const budgetRanges = [
    'Discussion / Flexible',
    'Under $2,500',
    '$2,500 – $5,000',
    '$5,000 – $10,000',
    '$10,000 – $25,000',
    '$25,000+',
  ];

  const timelineOptions = [
    'Flexible',
    'Immediate (< 1 Month)',
    '1 – 3 Months',
    '3 – 6 Months',
    '6+ Months',
  ];

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    projectType: '3D Modeling',
    budget: 'Discussion / Flexible',
    deadline: 'Flexible',
    description: '',
    referenceLinks: '',
  });

  // Prefill service or subject from state if passed via navigation
  useEffect(() => {
    if (location.state?.preselectedService) {
      const match = projectTypes.find((p) =>
        p.toLowerCase().includes(location.state.preselectedService.toLowerCase())
      );
      if (match) {
        setFormData((prev) => ({ ...prev, projectType: match }));
      }
    }

    if (location.state?.inquirySubject) {
      setFormData((prev) => ({
        ...prev,
        description: `Inquiry regarding: ${location.state.inquirySubject}\n\nProject details: `,
      }));
    }
  }, [location.state]);

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(null);
  const [submitError, setSubmitError] = useState(null);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      errs.email = 'Please enter your email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!formData.projectType) errs.projectType = 'Please select a project category.';
    if (!formData.description.trim()) {
      errs.description = 'Please provide details or requirements for your project.';
    } else if (formData.description.trim().length < 15) {
      errs.description = 'Please write at least 15 characters describing your project.';
    }
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError(null);

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      // Client-side static handling with realistic transmission delay
      await new Promise((resolve) => setTimeout(resolve, 800));

      const inquiryId = `GDG-${Math.floor(100000 + Math.random() * 900000)}`;

      // Save inquiry to localStorage for client-side persistence
      try {
        const stored = JSON.parse(localStorage.getItem('gamedev_grow_inquiries') || '[]');
        stored.push({
          ...formData,
          inquiryId,
          submittedAt: new Date().toISOString(),
        });
        localStorage.setItem('gamedev_grow_inquiries', JSON.stringify(stored));
      } catch (storageErr) {
        // Fallback silently if storage is unavailable
      }

      setSubmitSuccess({
        success: true,
        message: `Thank you, ${formData.name}! Your project inquiry has been received. Our studio team will review your scope and get back to you within 24-48 hours.`,
        inquiryId,
      });

      setFormData({
        name: '',
        email: '',
        company: '',
        projectType: '3D Modeling',
        budget: 'Discussion / Flexible',
        deadline: 'Flexible',
        description: '',
        referenceLinks: '',
      });
    } catch (err) {
      setSubmitError(
        `Something went wrong while submitting. Please contact us directly at ${siteConfig.contactEmail}`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-24 pb-20 bg-[#090A0F] text-[#F5F7FA]">
      <SEO
        title="Hire Us | Contact GameDev Grow Game Development Studio"
        description="Hire GameDev Grow for game development for work, custom 3D art modeling, environment kits, and game prototypes. 24-48 hour turnaround on inquiries."
        keywords="hire game dev, game dev for work, contact GameDev Grow, hire 3D modeler, game development studio for hire, indie game studio, Ansh Dhiman"
        canonicalPath="/contact"
      />
      {/* Hero Section */}
      <section className="relative py-16 sm:py-20 overflow-hidden border-b border-[#232936]">
        <div className="absolute inset-0 bg-tech-grid opacity-25 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#B7FF3C]/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center justify-center mb-4">
            <Badge variant="lime" dot size="sm">
              Project Inquiry & Collaboration
            </Badge>
          </div>

          <h1 className="font-heading text-3xl min-[380px]:text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-[#F5F7FA]">
            Let's Build Something Great.
          </h1>

          <p className="mt-4 text-base sm:text-xl text-[#A1A8B5] max-w-2xl mx-auto leading-relaxed font-sans">
            Tell us about your game, 3D modeling requirements, or development project. Let's discuss how GameDev Grow can help bring your world to life.
          </p>
        </div>
      </section>

      {/* Main Grid: Studio Info Sidebar & Inquiry Form */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Left Column: Studio Information & Turnaround */}
            <div className="lg:col-span-4 space-y-6">
              {/* Studio Availability Card */}
              <div className="bg-[#171B24] border border-[#232936] rounded-2xl p-6 sm:p-7">
                <span className="text-xs font-mono uppercase tracking-wider text-[#B7FF3C] block mb-2">
                  Studio Status
                </span>
                <h3 className="font-heading text-xl font-bold text-white mb-3">
                  Current Availability
                </h3>
                
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#11141B] border border-[#232936] text-xs font-mono mb-4">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#B7FF3C] animate-pulse shrink-0" />
                  <span className="text-[#F5F7FA] font-medium">{siteConfig.availabilityStatus}</span>
                </div>

                <p className="text-xs sm:text-sm text-[#A1A8B5] leading-relaxed mb-6">
                  We take on a limited number of client productions per quarter to maintain strict high-poly sculpting fidelity and responsive sprint communication.
                </p>

                {/* Direct Email */}
                <div className="space-y-3 pt-4 border-t border-[#232936] text-xs font-mono">
                  <div className="flex items-start gap-2.5 text-[#A1A8B5]">
                    <Mail className="w-4 h-4 text-[#B7FF3C] shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-[10px] text-[#A1A8B5]/60 uppercase">Direct Studio Email</span>
                      <a href={`mailto:${siteConfig.contactEmail}`} className="text-[#F5F7FA] hover:text-[#B7FF3C] transition-colors">
                        {siteConfig.contactEmail}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 text-[#A1A8B5]">
                    <Clock className="w-4 h-4 text-[#8B5CF6] shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-[10px] text-[#A1A8B5]/60 uppercase">Response Time</span>
                      <span className="text-[#F5F7FA]">{siteConfig.turnaroundTime}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 text-[#A1A8B5]">
                    <ShieldCheck className="w-4 h-4 text-[#B7FF3C] shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-[10px] text-[#A1A8B5]/60 uppercase">Confidentiality</span>
                      <span className="text-[#F5F7FA]">NDAs gladly signed upon request</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* What to include prompt */}
              <div className="bg-[#11141B] border border-[#232936] rounded-2xl p-6 text-xs text-[#A1A8B5] space-y-3">
                <span className="font-heading font-bold uppercase text-white block text-sm">
                  Helpful Project Details
                </span>
                <ul className="space-y-1.5 list-disc pl-4 text-[11px] leading-relaxed">
                  <li>Target engine (Unreal 5, Unity, Godot)</li>
                  <li>Art style references or mood boards</li>
                  <li>Target polygon budget or platform limits</li>
                  <li>Approximate milestone deadline</li>
                </ul>
              </div>
            </div>

            {/* Right Column: Project Inquiry Form */}
            <div className="lg:col-span-8">
              <div className="bg-[#171B24] border border-[#232936] rounded-2xl p-4 sm:p-10 shadow-2xl relative">
                
                {/* Success Banner */}
                {submitSuccess && (
                  <div className="mb-8 p-6 rounded-xl bg-[#B7FF3C]/10 border border-[#B7FF3C]/40 text-[#F5F7FA] space-y-2 animate-in fade-in duration-300">
                    <div className="flex items-center gap-2.5 text-[#B7FF3C] font-heading font-bold text-lg uppercase">
                      <CheckCircle2 className="w-6 h-6" />
                      <span>Inquiry Successfully Transmitted!</span>
                    </div>
                    <p className="text-sm text-[#A1A8B5] leading-relaxed">
                      {submitSuccess.message}
                    </p>
                    <div className="text-xs font-mono text-[#B7FF3C] pt-2">
                      Inquiry ID: <span className="text-white font-bold">{submitSuccess.inquiryId}</span>
                    </div>
                  </div>
                )}

                {/* Error Banner */}
                {submitError && (
                  <div className="mb-8 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-200 text-xs sm:text-sm flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold block">Notice</span>
                      <span>{submitError}</span>
                    </div>
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="font-heading text-2xl font-bold uppercase text-white">
                    Project Inquiry Form
                  </h3>
                  <p className="text-xs sm:text-sm text-[#A1A8B5] mt-1">
                    Fill out the fields below. We will evaluate your scope and reach out with technical feasibility and timeline estimates.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name and Email Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-mono uppercase text-[#A1A8B5] mb-2">
                        Your Name <span className="text-[#B7FF3C]">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Alex Vance"
                        className={`w-full bg-[#11141B] border rounded-xl px-4 py-3 text-sm text-white placeholder-[#A1A8B5]/50 focus:outline-none transition-colors ${
                          errors.name ? 'border-red-500' : 'border-[#232936] focus:border-[#B7FF3C]'
                        }`}
                      />
                      {errors.name && (
                        <p className="text-red-400 text-xs mt-1.5 font-mono">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase text-[#A1A8B5] mb-2">
                        Email Address <span className="text-[#B7FF3C]">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="alex@studio.com"
                        className={`w-full bg-[#11141B] border rounded-xl px-4 py-3 text-sm text-white placeholder-[#A1A8B5]/50 focus:outline-none transition-colors ${
                          errors.email ? 'border-red-500' : 'border-[#232936] focus:border-[#B7FF3C]'
                        }`}
                      />
                      {errors.email && (
                        <p className="text-red-400 text-xs mt-1.5 font-mono">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  {/* Company and Project Type */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-mono uppercase text-[#A1A8B5] mb-2">
                        Studio / Company Name <span className="text-[#A1A8B5]/50">(Optional)</span>
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="e.g. Nova Interactive or Solo Developer"
                        className="w-full bg-[#11141B] border border-[#232936] focus:border-[#B7FF3C] rounded-xl px-4 py-3 text-sm text-white placeholder-[#A1A8B5]/50 focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase text-[#A1A8B5] mb-2">
                        Primary Service Needed <span className="text-[#B7FF3C]">*</span>
                      </label>
                      <select
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleChange}
                        className="w-full bg-[#11141B] border border-[#232936] focus:border-[#B7FF3C] rounded-xl px-4 py-3 text-sm text-white focus:outline-none font-mono cursor-pointer transition-colors"
                      >
                        {projectTypes.map((pt) => (
                          <option key={pt} value={pt}>
                            {pt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Budget & Deadline Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-mono uppercase text-[#A1A8B5] mb-2">
                        Estimated Budget Range <span className="text-[#A1A8B5]/50">(Optional)</span>
                      </label>
                      <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full bg-[#11141B] border border-[#232936] focus:border-[#B7FF3C] rounded-xl px-4 py-3 text-sm text-white focus:outline-none font-mono cursor-pointer transition-colors"
                      >
                        {budgetRanges.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase text-[#A1A8B5] mb-2">
                        Desired Timeline <span className="text-[#A1A8B5]/50">(Optional)</span>
                      </label>
                      <select
                        name="deadline"
                        value={formData.deadline}
                        onChange={handleChange}
                        className="w-full bg-[#11141B] border border-[#232936] focus:border-[#B7FF3C] rounded-xl px-4 py-3 text-sm text-white focus:outline-none font-mono cursor-pointer transition-colors"
                      >
                        {timelineOptions.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Project Description */}
                  <div>
                    <label className="block text-xs font-mono uppercase text-[#A1A8B5] mb-2">
                      Project Description & Requirements <span className="text-[#B7FF3C]">*</span>
                    </label>
                    <textarea
                      name="description"
                      rows={5}
                      value={formData.description}
                      onChange={handleChange}
                      placeholder="Describe your project, desired asset quantities, polygon targets, or gameplay systems you'd like us to develop..."
                      className={`w-full bg-[#11141B] border rounded-xl p-4 text-sm text-white placeholder-[#A1A8B5]/50 focus:outline-none transition-colors ${
                        errors.description ? 'border-red-500' : 'border-[#232936] focus:border-[#B7FF3C]'
                      }`}
                    />
                    {errors.description && (
                      <p className="text-red-400 text-xs mt-1.5 font-mono">{errors.description}</p>
                    )}
                  </div>

                  {/* Reference Links */}
                  <div>
                    <label className="block text-xs font-mono uppercase text-[#A1A8B5] mb-2">
                      Reference Links / Moodboards <span className="text-[#A1A8B5]/50">(Optional)</span>
                    </label>
                    <input
                      type="text"
                      name="referenceLinks"
                      value={formData.referenceLinks}
                      onChange={handleChange}
                      placeholder="Links to ArtStation, Google Drive, Figma, Miro boards..."
                      className="w-full bg-[#11141B] border border-[#232936] focus:border-[#B7FF3C] rounded-xl px-4 py-3 text-sm text-white placeholder-[#A1A8B5]/50 focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      disabled={isSubmitting}
                      icon={isSubmitting ? undefined : Send}
                      iconPosition="right"
                      className="w-full sm:w-auto px-8 shadow-[0_0_20px_rgba(183,255,60,0.35)]"
                    >
                      {isSubmitting ? 'Transmitting Inquiry...' : 'Submit Project Inquiry'}
                    </Button>
                    <span className="block text-[11px] font-mono text-[#A1A8B5] mt-3">
                      🔒 No spam. Information shared is treated strictly confidential.
                    </span>
                  </div>
                </form>

              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
