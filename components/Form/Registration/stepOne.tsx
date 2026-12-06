import React, { JSX } from 'react';
import Button from '../../Buttons/button';
import { CfpStepProps } from '../../../types/types';
import { fetchPageClient, useFields, readVunoraVisitorId } from '../../../lib/vunora';

function StepOneRegistration({ setStep, setForm, data }: CfpStepProps): JSX.Element {
  const { data: cmsPage } = fetchPageClient('register-2026', { visitorId: readVunoraVisitorId() });
  const f = useFields(cmsPage);
  const fullName = data.fullName ?? '';
  const email = data.email ?? '';

  return (
    <form onSubmit={(e) => setStep(e, 2)} data-test="reg-step-one">
      <h1 id="step-one-heading" className="text-white font-bold text-4xl lg:text-3xl">{f.step_one_heading_1 ?? 'Personal Info'}</h1>
      <p className="text-dark-600 border-b border-dark-700 pb-2 mb-2">{f.step_one_para_1 ?? 'Tell us who you are so we can prepare your ticket.'}</p>
      <div className=" space-y-2 last:space-y-6" role="group" aria-labelledby="step-one-heading">
        <div className='space-y-1'>
          <label htmlFor="fullName" className="text-dark-600 text-lg">
            {f.step_one_text_1 ?? 'Full name'} <span aria-hidden="true">*</span>
          </label>
          <input
            id="fullName"
            required
            value={fullName}
            className="w-full p-4 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2 focus:ring-offset-gray-900 border border-pink-500"
            onChange={(e) => setForm((prev) => ({ ...prev, fullName: e.target.value }))}
            data-test="reg-step-one-name"
          />

        </div>

        <div className='space-y-1'>
          <label htmlFor="email" className="text-dark-600 text-lg block">
            {f.step_one_text_2 ?? 'Email address'} <span aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            required
            type="email"
            value={email}
            className="w-full p-4 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2 focus:ring-offset-gray-900 border border-pink-500"
            onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
            data-test="reg-step-one-email"
          />
        </div>
        <Button
          className='w-full'
          type="submit"
          test="reg-step-one-next"
        >
          {f.step_one_button_label_1 ?? 'Next'}
        </Button>
      </div>
    </form>
  );
}

export default StepOneRegistration;
