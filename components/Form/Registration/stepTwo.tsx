import React, { JSX } from 'react';
import Button from '../../Buttons/button';
import { CfpStepProps } from '../../../types/types';
import { cities } from '../../../config/conference-data';
import { fetchPageClient, useFields, readVunoraVisitorId } from '../../../lib/vunora';

function StepTwoRegistration({
  setStep,
  setForm,
  data,
}: CfpStepProps): JSX.Element {
  const { data: cmsPage } = fetchPageClient('register-2026', { visitorId: readVunoraVisitorId() });
  const f = useFields(cmsPage);
  const company = data.company || '';
  const role = data.role || '';
  const preferredCity = data.preferredCity || '';
  return (
    <form onSubmit={(e) => setStep(e, 3)} data-test="reg-step-two">
      <h1
        id="step-two-heading"
        className="text-white font-bold text-4xl lg:text-3xl"
      >
        {f.step_two_heading_1 ?? 'Event Details'}
      </h1>
      <p className="text-dark-600 border-b border-dark-700 pb-2 mb-2">
        {f.step_two_para_1 ?? 'Tell us how you\'ll attend so we can reserve your place.'}
      </p>
      <div
        className="space-y-2 last:space-y-6"
        role="group"
        aria-labelledby="step-two-heading"
      >
        <div className="space-y-1">
          <label htmlFor="company" className="text-dark-600 text-lg">
            {f.step_two_text_1 ?? 'Company'}
          </label>
          <input
            id="company"
            className="w-full p-4 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2 focus:ring-offset-gray-900 border border-pink-500"
            value={company}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, company: e.target.value }))
            }
            data-test="reg-step-two-company"
          />
        </div>
        <div className="space-y-1">
          <label htmlFor="role" className="text-dark-600 text-lg block">
            {f.step_two_text_2 ?? 'Role'}
          </label>
          <input
            id="role"
            className="w-full p-4 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2 focus:ring-offset-gray-900 border border-pink-500"
            value={role}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, role: e.target.value }))
            }
            data-test="reg-step-two-role"
          />
        </div>
        <div className="space-y-1">
          <label
            htmlFor="preferredCity"
            className="text-dark-600 text-lg block"
          >
            {f.step_two_text_3 ?? 'Preferred city'} <span className="text-red-500">*</span>
          </label>
          <select
            id="preferredCity"
            className="w-full p-4 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2 focus:ring-offset-gray-900 border border-pink-500"
            value={preferredCity}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, preferredCity: e.target.value }))
            }
            required
            data-test="reg-step-two-city"
          >
            <option value="" disabled>
              {f.step_two_text_4 ?? 'Select'}
            </option>
            {cities.map((c) => (
              <option key={c.name} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center space-x-2 w-full">
          <Button
            type="button"
            onClick={() => setStep(null, 1)}
            className="flex-1"
          >
            {f.step_two_button_label_1 ?? 'Back'}
          </Button>

          {/* Next */}
          <Button type="submit" className="flex-1" test="reg-step-three-next">
            {f.step_two_button_label_2 ?? 'Next'}
          </Button>
        </div>
      </div>
    </form>
  );
}

export default StepTwoRegistration;
