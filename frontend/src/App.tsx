import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  type ColumnDef,
} from "@tanstack/react-table";
import "./App.css";
import { type ServiceResponse, type Order, ORDER_STATUSES } from "./types";
import { useEffect, useState } from "react";
import axios from "axios";
import { format } from "date-fns";

const columns: ColumnDef<Order>[] = [
  {
    accessorKey: "id",
    header: "ID",
    cell: (item) => {
      return <span>{item.getValue() as String}</span>;
    },
  },
  {
    accessorKey: "total",
    header: "Total",
    cell: (item) => {
      return <span>{item.getValue() as String}</span>;
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: (item) => {
      const status = ORDER_STATUSES[item.row.original.status];
      return <span>{status.value}</span>;
    },
  },
  {
    accessorKey: "createdAt",
    header: "Created At",
    cell: (item) => {
      const formattedTime = format(
        item.getValue() as string,
        "yyyy MM dd / MM:HH"
      );
      return <span>{formattedTime}</span>;
    },
  },
];

function App() {
  const [data, setData] = useState<Order[]>([]);

  const fetchOrders = async () => {
    try {
      const res = await axios.get<ServiceResponse<Order[]>>(
        import.meta.env.VITE_API + "/orders"
      );
      if (res.data.success) {
        setData(res.data.responseObject);
      }
    } catch (error) {
      console.log({ error });
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const table = useReactTable({
    columns,
    data,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <>
      <div className="container">
        <div className="header">Orders</div>
        <div className="table-container">
          <table>
            <thead>
              {table.getHeaderGroups().map((item) => (
                <tr key={item.id}>
                  {item.headers.map((h) => (
                    <th>
                      {flexRender(h.column.columnDef.header, h.getContext())}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              {table.getCoreRowModel().rows.map((item) => (
                <tr key={item.id}>
                  {item.getVisibleCells().map((col) => (
                    <th>
                      {flexRender(col.column.columnDef.cell, col.getContext())}
                    </th>
                  ))}
                </tr>
              ))}
              {/* <tr>
                <th>Order ID</th>
                <th>User</th>
                <th>Project</th>
                <th>Address</th>
                <th>Status</th>
              </tr>
              <tr>
                <th>Order ID</th>
                <th>User</th>
                <th>Project</th>
                <th>Address</th>
                <th>Status</th>
              </tr> */}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default App;
