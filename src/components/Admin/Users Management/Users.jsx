/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import UsersKPIs from "./UsersKPIs";
import UsersFilterHeader from "./UsersFilterHeader";
import UsersTable from "./UsersTable";
import UserModal from "./UserModal";
import ChangePasswordModal from "./ChangePasswordModal";
import {
  changeUserPassword,
  changeUserStatus,
  createUser,
  deleteUser,
  getAllUsers,
  getUsersStats,
  updateUser,
} from "../../../Redux/Actions/userAction";
import { RESET_USER_ACTION } from "../../../Redux/Type";
import AppPagination from "@/components/Utility/pagination";
import LoadingSpinner from "@/components/Utility/LoadingSpinner";

const PAGE_LIMIT = 15;

const Users = () => {
  const dispatch = useDispatch();
  const {
    users = [],
    paginationResult,
    userLoading = false,
    userActionResult,
  } = useSelector((state) => state.users || {});

  const [filters, setFilters] = useState({
    search: "",
    role: "",
    status: "",
    dateFrom: "",
    dateTo: "",
  });
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [userForPasswordChange, setUserForPasswordChange] = useState(null);

  const [searchParams] = useSearchParams();
  const page = Number(searchParams.get("page")) || 1;

  useEffect(() => {
    dispatch(getAllUsers(page, PAGE_LIMIT));
  }, [dispatch, page]);

  useEffect(() => {
    if (userActionResult?.status === "success") {
      setIsUserModalOpen(false);
      setIsPasswordModalOpen(false);
      Promise.all([
        dispatch(getAllUsers(page, PAGE_LIMIT)),
        dispatch(getUsersStats()),
      ]);
      dispatch({ type: RESET_USER_ACTION });
    }
  }, [dispatch, userActionResult, page]);

  const totalPages = paginationResult?.numberOfPages;

  const normalizedUsers = useMemo(
    () =>
      users.map((user) => ({
        ...user,
        id: user._id,
        status: user.isActive === false ? "banned" : "active",
        avatar: user.image || undefined,
        lastLogin: user.updatedAt
          ? new Date(user.updatedAt).toISOString().split("T")[0]
          : "",
      })),
    [users],
  );

  // Filter Logic
  const filteredUsers = useMemo(() => {
    return normalizedUsers.filter((user) => {
      const matchSearch =
        user.name?.toLowerCase().includes(filters.search.toLowerCase()) ||
        user.email?.toLowerCase().includes(filters.search.toLowerCase());

      const matchRole = filters.role ? user.role === filters.role : true;
      const matchStatus = filters.status
        ? user.status === filters.status
        : true;

      const matchDateFrom = filters.dateFrom
        ? new Date(user.lastLogin) >= new Date(filters.dateFrom)
        : true;
      const matchDateTo = filters.dateTo
        ? new Date(user.lastLogin) <= new Date(filters.dateTo)
        : true;

      return (
        matchSearch && matchRole && matchStatus && matchDateFrom && matchDateTo
      );
    });
  }, [normalizedUsers, filters]);

  // Handlers
  const handleResetFilters = () => {
    setFilters({ search: "", role: "", status: "", dateFrom: "", dateTo: "" });
  };

  const handleOpenAddModal = () => {
    setSelectedUser(null);
    setIsUserModalOpen(true);
  };

  const handleOpenEditModal = (user) => {
    setSelectedUser(user);
    setIsUserModalOpen(true);
  };

  const handleOpenPasswordModal = (user) => {
    setUserForPasswordChange(user);
    setIsPasswordModalOpen(true);
  };

  const handleToggleStatus = (user) => {
    dispatch(changeUserStatus(user.id, user.status !== "active"));
  };

  const handleDeleteUser = (id) => {
    if (window.confirm("هل أنت متأكد من حذف هذا المستخدم؟")) {
      dispatch(deleteUser(id));
    }
  };

  const handleSaveUser = (formData) => {
    const payload =
      formData.image instanceof File
        ? (() => {
            const data = new FormData();
            Object.entries(formData).forEach(([key, value]) => {
              if (value !== "" && value !== null && value !== undefined) {
                data.append(key, value);
              }
            });
            return data;
          })()
        : formData;

    if (selectedUser) {
      dispatch(updateUser(selectedUser.id, payload));
    } else {
      dispatch(createUser(payload));
    }
  };

  const handleChangePassword = (newPassword) => {
    dispatch(changeUserPassword(userForPasswordChange?.id, newPassword));
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* 1. KPIs */}
      <UsersKPIs />

      {/* 2. Filter Header */}
      <UsersFilterHeader
        filters={filters}
        setFilters={setFilters}
        onOpenAddModal={handleOpenAddModal}
        onResetFilters={handleResetFilters}
      />

      {/* 3. Users Table */}
      {userLoading ? (
        <div className="flex justify-center items-center py-8">
          <LoadingSpinner />
        </div>
      ) : (
        <UsersTable
          users={filteredUsers}
          onEdit={handleOpenEditModal}
          onChangePassword={handleOpenPasswordModal}
          onToggleStatus={handleToggleStatus}
          onDelete={handleDeleteUser}
        />
      )}

      {/* 4. Add / Edit Modal */}
      <UserModal
        isOpen={isUserModalOpen}
        onClose={() => setIsUserModalOpen(false)}
        onSubmit={handleSaveUser}
        selectedUser={selectedUser}
      />

      {/* 5. Change Password Modal */}
      <ChangePasswordModal
        isOpen={isPasswordModalOpen}
        onClose={() => setIsPasswordModalOpen(false)}
        onSubmit={handleChangePassword}
        userName={userForPasswordChange?.name}
      />

      {totalPages > 1 && <AppPagination totalPages={totalPages} />}
    </div>
  );
};

export default Users;
