import "./datatable.scss";
import { DataGrid } from "@mui/x-data-grid";
import { userColumns} from "../../datatablesource";
import { Link, useLocation } from "react-router-dom";
import useFetch from "../../hooks/useFetch"
import { useEffect, useState } from "react";
import axios from "axios";
const Datatable = ({ columns }) => {
  const location = useLocation();
  const path = location.pathname.split("/")[1];
  const [list, setList] = useState([]);
  const { data, loading, error } = useFetch(`http://localhost:5000/api/${path}`);

  useEffect(() => {
    setList(data);
  }, [data]);
 

  const handleDelete = async (id) => {
    try {
      setList(list.filter((item) => item._id !== id));
      await axios.delete(`http://localhost:5000/api/${path}/${id}`, { withCredentials: true });
      
    } catch (err) {
      console.log(err);
    }
  };


  let displayColumns = columns;
  if (path === "users") {
    displayColumns = userColumns;
  } 

  const actionColumn = [
    {
      field: "action",
      headerName: "Action",
      width: 200,
      renderCell: (params) => {
        return (
          <div className="cellAction">
            <Link to={`/${path}/test`} style={{ textDecoration: "none" }}>
              <div className="viewButton">View</div>
            </Link>
            <div
              className="deleteButton"
              onClick={() => handleDelete(params.row._id)}
            >
              Delete
            </div>
          </div>
        );
      },
    },
  ];

  return (
    <div className="datatable">
      <div className="datatableTitle">
        Add New {path}
        <Link to={`/${path}/new`} className="link">
          Add New
        </Link>
      </div>
      <DataGrid
        className="datagrid"
        rows={list || []} 
        columns={displayColumns.concat(actionColumn)}
        pageSize={9}
        rowsPerPageOptions={[9]}
        checkboxSelection
        getRowId={(row) => row._id}
      />
    </div>
  );
};

export default Datatable;
