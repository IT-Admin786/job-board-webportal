import { InputWithLabel } from "@/components/common";
import { Button, Textarea } from "@/components/ui";

export function BlogCommentForm() {
  return (
    <form className="flex flex-col gap-4" aria-label="Post a comment">
      <Textarea
        placeholder="Share your thoughts..."
        aria-label="Comment"
        className="min-h-24"
      />
      <div className="grid grid-cols-2 gap-4">
        <InputWithLabel
          label="Name"
          required
          labelProps={{ htmlFor: "comment-name" }}
          inputProps={{ id: "comment-name", placeholder: "Your name" }}
        />
        <InputWithLabel
          label="Email"
          required
          labelProps={{ htmlFor: "comment-email" }}
          inputProps={{
            id: "comment-email",
            type: "email",
            placeholder: "your@email.com",
          }}
        />
      </div>
      <Button className="self-end">Post Comment</Button>
    </form>
  );
}
