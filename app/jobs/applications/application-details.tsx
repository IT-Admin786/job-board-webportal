import { Form } from "lucide-react";

import { Card, CardHeader } from "@/components/ui";

export function ApplicationDetails() {
  return (
    <Card className="my-8 max-w-xl mx-auto space-y-4">
      <div>
        <CardHeader className="flex items-center gap-2">
          <Form size={18} /> Application Details
        </CardHeader>
        <p className="text-body-md text-muted-foreground">
          Here you can see the details of your application.
        </p>
      </div>

      <p>
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nesciunt
        tenetur expedita libero cumque. Alias esse laboriosam id minima, nam ex
        vero perspiciatis nisi temporibus quibusdam quos libero molestiae
        explicabo ipsa suscipit itaque doloremque. Voluptatum, consequuntur
        praesentium. Accusantium animi doloremque mollitia doloribus facere
        enim, cumque aliquid cum rem voluptate exercitationem est laboriosam
        natus. Quibusdam, tempora voluptatibus quas ducimus excepturi
        dignissimos eos quo voluptate itaque, accusantium exercitationem laborum
        quos iste distinctio nisi, facere necessitatibus! Blanditiis
        necessitatibus reiciendis quo assumenda magni quibusdam esse animi
        deleniti, earum harum magnam laborum fuga qui a, illo nam aut quidem
        quam asperiores dolorum. Molestias fuga omnis perspiciatis.
      </p>
    </Card>
  );
}
