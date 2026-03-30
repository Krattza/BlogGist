import { useNavigate } from "react-router-dom";

const Sidebar = ({setIsAdminLogin}) => {
  const navigate = useNavigate();

  return (
    <div className='flex flex-col gap-6 text-lg text-gray-700 h-full bg-[#f3efe8] border border-[#e7e0d6] rounded-xl p-4'>
      <p className='font-semibold text-gray-900 text-2xl'>Admin</p>

      <ul className='flex flex-col gap-4 font-semibold'>
        <li
          onClick={() => navigate('/admin')}
          className='cursor-pointer hover:text-black transition'
        >
          Posts
        </li>

        <li
          onClick={() => navigate('/admin/users')}
          className='cursor-pointer hover:text-black transition'
        >
          Users
        </li>

      </ul>
    </div>
  );
};

export default Sidebar;