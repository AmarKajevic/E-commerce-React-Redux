// Sidebar.tsx
import  { useEffect } from "react";
import "./Sidebar.scss";
import { Link } from "react-router-dom";

import {
  fetchAsyncCategories,
  getAllCategories,
} from "../../store/categorySlice";
import {
  getSidebarStatus,
  setSidebarOff,
} from "../../store/SidebarSlice";

import { useAppDispatch, useAppSelector } from "../../utils/hooks";

const Sidebar = () => {
  const dispatch = useAppDispatch();

  const isSidebarOn = useAppSelector(getSidebarStatus);
  const categories = useAppSelector(getAllCategories);

  useEffect(() => {
    dispatch(fetchAsyncCategories());
  }, [dispatch]);

  return (
    <aside className={`sidebar ${isSidebarOn ? "hide-sidebar" : ""}`}>
      <button
        type="button"
        className="sidebar-hide-btn"
        onClick={() => dispatch(setSidebarOff())}
      >
        <i className="fas fa-times"></i>
      </button>

      <div className="sidebar-cnt">
        <div className="cat-title fs-17 text-uppercase fw-6 ls-1h">
          All Categories
        </div>

        <ul className='cat-list '>
          {categories
            .map((category: any, idx:number) => (
              <li
                key={idx}
                onClick={() => dispatch(setSidebarOff())}
              >
                <Link
                  to={`/category/${category.slug}`}
                  className="cat-list-link text-black text-capitalize"
                >
                  {category.name || category.replace(/-/g, " ")}
                </Link>
              </li>
            ))}
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;