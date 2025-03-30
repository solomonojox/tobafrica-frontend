import { useState } from 'react';
import FormOne from './FormOne';
import FormTwo from './FormTwo';
import ProgressIndicator from './ProgressIndicator';

// import WaitingLoader from '../Components/Loaders/WaitingLoader';

const steps = [
  { title: 'Event Info', component: FormOne },
  { title: 'Tickets', component: FormTwo }
];

const MultiStepForm = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [eventId, setEventId] = useState('');

  const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  
  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 0));

  const CurrentComponent = steps[currentStep].component;

  return (
    <div className='lg:mx-6 my-4 p-4 w-full '>
      <ProgressIndicator currentStep={currentStep} />

      <CurrentComponent
        nextStep={nextStep}
        prevStep={prevStep}
        eventId={eventId}
        setEventId={setEventId}
      />
    </div>
  );
};

export default MultiStepForm;