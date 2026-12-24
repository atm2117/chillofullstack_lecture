import { Outlet } from "react-router";

const PrivateLayout = () => {
  return (
    <section className="border border-red-200">
      private layout
      <Outlet />
    </section>
  );
};

export default PrivateLayout;
