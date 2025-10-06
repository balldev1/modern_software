import HeaderAdmin from "../layout/header-admin";

export default function LayoutAdmin({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <HeaderAdmin />
      <div className="flex flex-col  pt-0 bg-gray-50 min-h-screen">
        {children}
      </div>
    </>
  );
}
