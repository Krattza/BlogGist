import Sidebar from "../../components/admin/Sidebar";
import UserHero from "../../components/admin/users/UserHero";

const UsersPage = () => {
  return (
    <>
      <div className="grid grid-cols-[1fr_4fr]">
        <Sidebar />
        <UserHero />
      </div>
    </>
  );
};

export default UsersPage;
