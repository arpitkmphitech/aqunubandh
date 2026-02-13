import Image from "@/components/common/Images";
import {
  DEFAULT_PROFILE_IMAGE,
  DELETE_ICON,
  EDIT_LINE_ICON,
  EYE_ICON,
} from "@/lib/images";
import { breakpoints } from "@/lib/utils";
import { createColumnHelper } from "@tanstack/react-table";
import { Minus } from "lucide-react";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router";

const useColumnDef = (fns) => {
  const navigate = useNavigate();
  const columnHelper = createColumnHelper();
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);

  const handleResize = () => {
    setScreenWidth(window.innerWidth);
  };

  useEffect(() => {
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const getColumnSize = (sizes) => {
    if (typeof sizes === "number") {
      return sizes;
    } else if (sizes && typeof sizes === "object") {
      const breakpointKeys = Object.keys(breakpoints).reverse();
      for (const key of breakpointKeys) {
        if (screenWidth >= breakpoints[key] && sizes[key] !== undefined) {
          return sizes[key];
        }
      }
      return sizes.default !== undefined ? sizes.default : null;
    } else {
      return null;
    }
  };
  const cellBuilder = useCallback((props, el) => {
    return props.getValue() ?? <Minus className="size-4" />;
  }, []);

  const rowBuilder = useCallback(
    (accessor, header, cell, size = null, align = "start") => {
      return columnHelper.accessor(accessor, {
        header,
        cell,
        size: getColumnSize(size),
        meta: {
          align: align,
        },
      });
    },
    [],
  );

  const employee = useMemo(
    () => [
      rowBuilder(
        "name",
        () => <p className="pl-4">Name</p>,
        ({ getValue, row }) => (
          <div className="flex items-center gap-3 pl-3.5">
            <Image
              src={row?.original?.profile || DEFAULT_PROFILE_IMAGE}
              alt="profile"
              className="size-[46px] object-cover rounded-full"
            />
            <p className="text-wrap break-all">{getValue()}</p>
          </div>
        ),
        {
          "4xl": null,
          "3xl": 400,
          default: 300,
        },
      ),
      rowBuilder(
        "email",
        "Email",
        ({ getValue }) => (
          <p className="break-all text-wrap lowercase">{getValue()}</p>
        ),
        {
          "4xl": null,
          "3xl": 500,
          default: 400,
        },
      ),
      rowBuilder(
        "phone",
        "Phone Number",
        ({ getValue, row }) => (
          <p className="break-all">{`+${row?.original?.cCode} ${getValue()}`}</p>
        ),
        {
          "3xl": 300,
          default: 250,
        },
      ),
      rowBuilder(
        "totalFarm",
        "Farms",
        ({ getValue }) => (
          <p className="break-all">
            {getValue() || 0} Farm{getValue() > 1 ? "s" : ""}
          </p>
        ),
        {
          "3xl": 200,
          default: 160,
        },
      ),
      rowBuilder(
        "action",
        "Action",
        ({ row }) => (
          <div
            className="cursor-pointer h-10 w-10 bg-light-white rounded-full flex items-center justify-center"
            onClick={() => navigate(`/users/${row.original._id}`)}
          >
            <img src={EYE_ICON} alt="EYE_ICON" />
          </div>
        ),
        { default: 100 },
      ),
    ],
    [screenWidth],
  );

  const farm = useMemo(
    () => [
      rowBuilder(
        "name",
        () => <p className="pl-4">Farm Name</p>,
        ({ getValue }) => <p className="break-all pl-3.5">{getValue()}</p>,
      ),
      rowBuilder("totalUsers", "Users", ({ getValue }) => (
        <p className="break-all">
          {getValue() || 0} User{getValue() > 1 ? "s" : ""}
        </p>
      )),
      rowBuilder("totalPonds", "Ponds", ({ getValue }) => (
        <p className="break-all">
          {getValue() || 0} Pond{getValue() > 1 ? "s" : ""}
        </p>
      )),
      rowBuilder(
        "action",
        "Action",
        ({ row }) => (
          <div
            className="cursor-pointer h-10 w-10 bg-light-white rounded-full flex items-center justify-center"
            onClick={() => navigate(`/farms/${row.original._id}`)}
          >
            <img src={EYE_ICON} alt="EYE_ICON" />
          </div>
        ),
        { default: 120 },
      ),
    ],
    [screenWidth],
  );

  const geneticLine = useMemo(
    () => [
      rowBuilder(
        "name",
        () => <p className="pl-4">Name</p>,
        ({ getValue }) => <p className="break-all pl-3.5">{getValue()}</p>,
      ),
      rowBuilder(
        "action",
        () => <p className="pl-3">Actions</p>,
        ({ row }) => (
          <div className="flex gap-3">
            <div
              className="cursor-pointer h-10 w-10 bg-light-white rounded-full flex items-center justify-center"
              onClick={() => fns.onEditClick(row.original)}
            >
              <img src={EDIT_LINE_ICON} alt="EDIT_LINE_ICON" />
            </div>
            <div
              className="cursor-pointer h-10 w-10 bg-light-white rounded-full flex items-center justify-center"
              onClick={() => fns.onDeleteClick(row.original)}
            >
              <img src={DELETE_ICON} alt="DELETE_ICON" />
            </div>
          </div>
        ),
        { default: 140 },
      ),
    ],
    [screenWidth],
  );

  return { employee, farm, geneticLine };
};

export default useColumnDef;
