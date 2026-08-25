import { useStepper } from "@/components/context";
import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

type StepperLineProps = {
    maxStep: number;
    stepLabels: string[];
    enableClick?: boolean;
}

export function StepperLine({maxStep, enableClick, stepLabels}: StepperLineProps) {
    const {step:selectedStep, setStep} = useStepper();
    const steps: number[] = [...Array(maxStep+1).keys()].slice(1);

    if(stepLabels.length < maxStep){
        throw new Error('Provide Step labels for all steps');
    }

    return (
        <ul className="flex items-center gap-12 w-fit">
            {steps.map((step, index) => {
                const componentKey = `step-${index}`;
                const isPreviousStep = step < selectedStep;
                const isLastStep = step === maxStep;

                    return (
                        <li key={componentKey} className="flex flex-col items-center gap-2 relative w-control-sm">
                            <Button variant={isPreviousStep ? "primary" :"secondary"} size='icon-sm' className={cn(
                                'rounded-full ',
                                !enableClick && 'hover:bg-card',
                                enableClick && 'cursor-pointer',
                                !isPreviousStep && 'border-border-muted border-2 text-muted-foreground font-normal',
                                isPreviousStep && "hover:bg-primary",
                                Number(step)===selectedStep && 'border-primary text-primary font-bold',
                            )}

                            onClick={()=>{
                                if(enableClick){
                                    setStep(step);
                                }
                            }}
                            >
                                {isPreviousStep ? <Check /> : step}
                            </Button>
                            <p className="text-caption text-muted-foreground">{stepLabels[Number(step)-1]}</p>
                            { !isLastStep &&
                            <div className="absolute -translate-y-1/2 border-b-2 w-11 stepper-line__line"></div>
                            }
                        </li>
                    )
             })
            }
        </ul>
    )
}
