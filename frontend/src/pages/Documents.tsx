import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DownloadableResources from "@/components/DownloadableResources";

const Documents = () => {
  return (
    <div className="min-h-screen">
      <Helmet>
        <title>Safety Documents & Resources - NordSafe EHS</title>
        <meta name="description" content="Access downloadable workplace safety resources, EHS templates, compliance guides, and safety documentation to support your organization's safety programs." />
        <link rel="canonical" href="https://nordsafe.lovable.app/documents" />
      </Helmet>
      <Header />
      <main className="pt-16">
        <DownloadableResources />
      </main>
      <Footer />
    </div>
  );
};

export default Documents;