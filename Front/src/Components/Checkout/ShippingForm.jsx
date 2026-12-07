
import { User, Phone, MapPin, Home } from "lucide-react";

export default function ShippingForm({ formData, handleChange }) {

    const inputClass = `
        w-full bg-[#111C2E]
        border border-cyan-500/10
        rounded-xl px-4 py-3
        text-white placeholder-gray-500
        outline-none
        focus:border-cyan-400
        transition
    `;

    return (
        <div className="bg-[#0B1220] border border-cyan-500/10 rounded-2xl p-6 md:p-8">

            <h2 className="text-2xl font-bold text-white mb-2">
                Shipping Details
            </h2>

            <p className="text-gray-400 text-sm mb-8">
                Enter your information to receive your order.
            </p>

            <div className="space-y-5">

                <div>
                    <label className="block text-gray-300 text-sm mb-2">
                        Full Name
                    </label>
                    <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                        <input
                            type="text"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleChange}
                            placeholder="Enter your full name"
                            required
                            className={`${inputClass} pl-11`}
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-gray-300 text-sm mb-2">
                        Phone Number
                    </label>
                    <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                        <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="01xxxxxxxxx"
                            pattern="01[0-2,5]{1}[0-9]{8}"
                            title="Enter a valid Egyptian mobile number"
                            required
                            className={`${inputClass} pl-11`}
                        />
                    </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">

                    <div>
                        <label className="block text-gray-300 text-sm mb-2">
                            Governorate
                        </label>
                        <select
                            name="governorate"
                            value={formData.governorate}
                            onChange={handleChange}
                            required
                            className={inputClass}
                        >
                            <option value="">Select Governorate</option>
                            <option value="Cairo">Cairo</option>
                            <option value="Giza">Giza</option>
                            <option value="Alexandria">Alexandria</option>
                            <option value="Suez">Suez</option>
                            <option value="Ismailia">Ismailia</option>
                            <option value="Port Said">Port Said</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-gray-300 text-sm mb-2">
                            City / Area
                        </label>
                        <input
                            type="text"
                            name="city"
                            value={formData.city}
                            onChange={handleChange}
                            placeholder="Enter your city"
                            required
                            className={inputClass}
                        />
                    </div>

                </div>

                <div>
                    <label className="block text-gray-300 text-sm mb-2">
                        Full Address
                    </label>
                    <div className="relative">
                        <MapPin className="absolute left-4 top-4 text-gray-500" size={18} />
                        <textarea
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            placeholder="Street, building, apartment..."
                            rows={3}
                            required
                            className={`${inputClass} pl-11 resize-none`}
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-gray-300 text-sm mb-2">
                        Additional Notes (Optional)
                    </label>
                    <div className="relative">
                        <Home className="absolute left-4 top-4 text-gray-500" size={18} />
                        <textarea
                            name="notes"
                            value={formData.notes}
                            onChange={handleChange}
                            placeholder="Any delivery instructions?"
                            rows={2}
                            className={`${inputClass} pl-11 resize-none`}
                        />
                    </div>
                </div>

            </div>
        </div>
    );
}
