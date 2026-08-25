import { InputWithLabel } from "@/components/common";
import { Card, CardHeader, RadioGroup } from "@/components/ui";

import { PREFERRED_CONTACT_METHODS } from "@/lib/constants";

export function ApplicationContactStep() {
return (
    <>
        <CardHeader>
            Contact Information
        </CardHeader>
        <h3 className="text-muted-foreground">
            Confirm your contact details for this application.
        </h3>

        <Card tone="primary-muted" as="p" padded="sm" edge="rounded-flush-lg" className="text-body-sm" >
            Your profile information has been prefilled. Please review and update if needed.
        </Card>

        <form className="grid grid-cols-2 gap-4 w-full">
            <InputWithLabel
                label="First Name"
                inputProps={{
                    type: "text",
                    placeholder: "Enter your first name",
                }}
                required
            />

            <InputWithLabel
                label="Last Name"
                inputProps={{
                    type: "text",
                    placeholder: "Enter your last name",
                }}
                required
            />

            <InputWithLabel
                label="Email Address"
                inputProps={{
                    type: "email",
                    placeholder: "Enter your email address",
                }}
                description="We'll send application updates to this email"
                containerClassName="col-span-2"
                required
            />

            <InputWithLabel
                label="Phone Number"
                inputProps={{
                    type: "tel",
                    placeholder: "Enter your phone number",
                }}
                containerClassName="col-span-2"
                required
            />

            <InputWithLabel
                label="City"
                inputProps={{
                    type: "text",
                    placeholder: "Enter your city",
                }}
                required
            />

            <InputWithLabel
                label="State"
                inputProps={{
                    type: "text",
                    placeholder: "Enter your state",
                }}
                required
            />

            <RadioGroup
                name="preferredContact"
                legend="Preferred Contact Method"
                orientation="horizontal"
                options={PREFERRED_CONTACT_METHODS}
                defaultValue="email"
                className="col-span-2"
            />
        </form>
    </>
)
}
