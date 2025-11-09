import Topnavigation from "@/components/navigation/Topnavigation";
import Footer from "@/components/navigation/Footer";
import Mobilenaviagtion from "@/components/navigation/Mobilenavigation";

const AppLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="App__layout">
      <div className="App__layout-topnavigation">
        <Topnavigation />
        <Mobilenaviagtion />
      </div>
      <div className="App__layout-body">{children}</div>
      <div className="App__layout-footer">
        <Footer />
      </div>
    </div>
  );
};

export default AppLayout;
