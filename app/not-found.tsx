import { NotFoundContent } from "@/components/common";
import { SiteFooter, SiteHeader } from "@/components/layout";

const NotFound = () => {
  return (
    <>
      <SiteHeader />
      <NotFoundContent />
      <SiteFooter />
    </>
  );
};

export default NotFound;
