import { Sidebar } from "flowbite-react";
import { useEffect, useState } from "react";
import { HiUser } from "react-icons/hi";
import { IoIosLogOut, IoMdCreate } from "react-icons/io";
import { Link, useLocation } from "react-router-dom";
import { MdOutlineHistory } from "react-icons/md";
import { FaAmazonPay } from "react-icons/fa";
import { MdOutlinePayment } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { IoMdCash } from "react-icons/io";
import { FaUserEdit } from "react-icons/fa";
import { signoutSuccess } from "../redux/user/userSlice";

export default function DashSidebar() {
  const location = useLocation();
  const [tab, setTab] = useState("");
  const dispatch = useDispatch();
  const { currentUser } = useSelector((state) => state.user);

  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const tabFromUrl = urlParams.get("tab");
    if (tabFromUrl) {
      setTab(tabFromUrl);
    }
  }, [location.search]);

  const handleSignout = async () => {
    try {
      const res = await fetch("/api/auth/signout", {
        method: "POST",
      });
      const data = await res.json();
      if (!res.ok) {
        console.log(data.message);
      } else {
        dispatch(signoutSuccess());
      }
    } catch (error) {
      console.log(error.message);
    }
  };
  return (
    <Sidebar className="w-full md:w-56">
      <Sidebar.Items>
        <Sidebar.ItemGroup className="flex flex-col gap-1">
          <Link to="/dashboard?tab=profile">
            <Sidebar.Item
              active={tab === "profile"}
              icon={HiUser}
              label={currentUser.isAdmin ? "Admin" : "User"}
              labelColor="dark"
              as="div"
            >
              Profile
            </Sidebar.Item>
          </Link>

          {currentUser.isAdmin == false && (
            <Link to="/dashboard?tab=complaint">
              <Sidebar.Item
                active={tab === "complaint"}
                icon={IoMdCreate}
                as="div"
              >
                Create Complaint
              </Sidebar.Item>
            </Link>
          )}

          {currentUser.isAdmin == false && (
            <Link to="/dashboard?tab=complainthistory">
              <Sidebar.Item
                active={tab === "complainthistory"}
                icon={MdOutlineHistory}
                as="div"
              >
                Complaint History
              </Sidebar.Item>
            </Link>
          )}

          

          

          {currentUser.isAdmin && (
            <Link to="/dashboard?tab=allcomplaints">
              <Sidebar.Item
                active={tab === "allcomplaints"}
                icon={MdOutlinePayment}
                as="div"
              >
                All complaints
              </Sidebar.Item>
            </Link>
          )}

{currentUser.isAdmin && (
            <Link to="/dashboard?tab=create-users">
              <Sidebar.Item
                active={tab === "create-users"}
                icon={FaUserEdit}
                as="div"
              >
                Create Users
              </Sidebar.Item>
            </Link>
          )}

         

          <Sidebar.Item
            icon={IoIosLogOut}
            className="cursor-pointer"
            as="div"
            onClick={handleSignout}
          >
            Sign Out
          </Sidebar.Item>
        </Sidebar.ItemGroup>
      </Sidebar.Items>
    </Sidebar>
  );
}
