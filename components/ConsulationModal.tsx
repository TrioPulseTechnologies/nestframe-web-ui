"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, X } from "lucide-react";

type Props = {
    open: boolean;
    onClose: () => void;
};

const propertyTypes = [
    "Apartment",
    "Villa",
    "Bungalow",
    "Penthouse",
    "Office",
    "Commercial Space",
    "Retail Store",
    "Hospitality",
    "Other",
];

export default function ConsultationModal({
    open,
    onClose,
}: Props) {
    const [phone, setPhone] = useState("");
    const [propertyType, setPropertyType] = useState("");
    const [note, setNote] = useState("");

    const handlePhoneChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const value = e.target.value.replace(/\D/g, "");

        if (value.length <= 10) {
            setPhone(value);
        }
    };

    const isValidPhone = /^[6-9]\d{9}$/.test(phone);

    const handleSubmit = async (
        e: React.FormEvent
    ) => {
        e.preventDefault();

        const response = await fetch("/api/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                formType: "consultation",
                mobile: phone,
                propertyType,
                note,
            }),
        });

        const data = await response.json();

        if (data.success) {
            alert(
                "Consultation request sent successfully."
            );

            onClose();
        }
    };

    return (
        <AnimatePresence>
            {open && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        onClick={onClose}
                        className="fixed inset-0 z-[90] bg-black/45 backdrop-blur-md"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{
                            opacity: 0,
                            scale: 0.95,
                            y: 25,
                        }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                            y: 0,
                        }}
                        exit={{
                            opacity: 0,
                            scale: 0.95,
                            y: 20,
                        }}
                        transition={{
                            duration: 0.25,
                        }}
                        className="
              fixed
              left-1/2
              top-1/2
              z-[100]
              w-[92%]
              max-w-md
              -translate-x-1/2
              -translate-y-1/2
              overflow-hidden
              rounded-[28px]
              bg-white
              shadow-[0_30px_100px_rgba(0,0,0,0.20)]
            "
                    >
                        {/* Header */}
                        <div className="relative border-b border-[#efe6dc] px-6 py-5">
                            <button
                                onClick={onClose}
                                className="
                  absolute
                  right-5
                  top-5
                  flex
                  h-8
                  w-8
                  items-center
                  justify-center
                  rounded-full
                  bg-[#f6f1eb]
                  transition
                  hover:bg-[#ece2d6]
                "
                            >
                                <X size={16} />
                            </button>

                            <p className="text-[11px] uppercase tracking-[0.3em] text-[#8b7561]">
                                Complimentary Consultation
                            </p>

                            <h2 className="mt-3 text-2xl font-light text-[#231d18]">
                                Discuss Your Project
                            </h2>

                            <p className="mt-2 text-sm leading-6 text-[#6b5f55]">
                                Share a few details and our team will contact you shortly.
                            </p>
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="space-y-4 p-6">
                            {/* Phone */}
                            <div>
                                <label className="mb-2 block text-sm font-medium text-[#231d18]">
                                    Mobile Number
                                </label>

                                <div
                                    className="
                    flex
                    items-center
                    rounded-2xl
                    border
                    border-[#e6ddd2]
                    bg-[#faf8f5]
                  "
                                >
                                    <span className="px-4 text-sm text-[#6b5f55]">
                                        +91
                                    </span>

                                    <input
                                        type="tel"
                                        value={phone}
                                        onChange={handlePhoneChange}
                                        placeholder="9876543210"
                                        className="
                      w-full
                      bg-transparent
                      px-2
                      py-4
                      outline-none
                    "
                                    />
                                </div>

                                {phone.length > 0 && !isValidPhone && (
                                    <p className="mt-2 text-xs text-red-500">
                                        Enter a valid Indian mobile number
                                    </p>
                                )}
                            </div>

                            {/* Property Type */}
                            <div>
                                <label className="mb-2 block text-sm font-medium text-[#231d18]">
                                    Property Type
                                </label>

                                <div className="relative">
                                    <select
                                        value={propertyType}
                                        onChange={(e) =>
                                            setPropertyType(e.target.value)
                                        }
                                        className="
                      w-full
                      appearance-none
                      rounded-2xl
                      border
                      border-[#e6ddd2]
                      bg-[#faf8f5]
                      px-5
                      py-4
                      outline-none
                      focus:border-[#8b7561]
                    "
                                    >
                                        <option value="">
                                            Select Property Type
                                        </option>

                                        {propertyTypes.map((type) => (
                                            <option
                                                key={type}
                                                value={type}
                                            >
                                                {type}
                                            </option>
                                        ))}
                                    </select>

                                    <ChevronDown
                                        size={18}
                                        className="
                      pointer-events-none
                      absolute
                      right-5
                      top-1/2
                      -translate-y-1/2
                      text-[#8b7561]
                    "
                                    />
                                </div>
                            </div>

                            {/* Note */}
                            <div>
                                <label className="mb-2 block text-sm font-medium text-[#231d18]">
                                    Project Notes
                                    <span className="ml-1 text-[#8b7561]">
                                        (Optional)
                                    </span>
                                </label>

                                <textarea
                                    rows={3}
                                    value={note}
                                    onChange={(e) =>
                                        setNote(e.target.value)
                                    }
                                    placeholder="Apartment renovation, villa interior, office redesign..."
                                    className="
                    w-full
                    resize-none
                    rounded-2xl
                    border
                    border-[#e6ddd2]
                    bg-[#faf8f5]
                    px-5
                    py-4
                    outline-none
                    focus:border-[#8b7561]
                  "
                                />
                            </div>

                            {/* CTA */}
                            <button
                                type="submit"
                                disabled={!isValidPhone}
                                className="
                  mt-2
                  w-full
                  rounded-full
                  bg-[#6b4f3a]
                  py-4
                  text-sm
                  font-medium
                  text-white
                  transition-all
                  duration-300
                  hover:scale-[1.02]
                  hover:bg-[#5a4130]
                  disabled:cursor-not-allowed
                  disabled:opacity-50
                "
                            >
                                Request Consultation
                            </button>

                            <p className="text-center text-xs text-[#8b7561]">
                                Usually responds within 24 hours.
                            </p>
                        </form>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}