import { ReactNode } from "react";

import { useStepper } from "@/components/context";
import { Button } from "@/components/ui";

import { cn } from "@/lib/utils";

type StepperNavigationProps = {
    maxStep: number;
    saveLabel?: ReactNode;
    className?: string;
    validateNext?: (step: number) => boolean;
}

export function StepperNavigation({maxStep, saveLabel, className, validateNext}: StepperNavigationProps) {
    const {step, goNext, goPrevious, isInitialized} = useStepper();

    if (!isInitialized) {
        throw new Error("StepperNavigation must be used within StepperProvider");
    }

    const isLastStep = step === maxStep;

    const nextButtonLabel = isLastStep ? saveLabel ?? 'Save' : 'Next';

    const handleNext = () =>{
        if(validateNext){
            const isValid = !validateNext(step)
            if(!isValid) return;
        }
        goNext(maxStep);
    }

    return (
        <div className={cn("flex py-3 justify-end", step > 1 && 'justify-between', className)}>
        {
            step > 1 && (
            <Button variant="secondary" onClick={goPrevious}>
               Previous
            </Button>
            )
        }
        <Button variant="primary" onClick={handleNext}>
            {nextButtonLabel}
        </Button>
        </div>
    );
}
