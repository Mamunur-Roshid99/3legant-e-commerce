import React, { useState } from "react";
import { Box, Drawer } from "@mui/material";
import { IoIosMenu } from "react-icons/io";
import { IoCloseSharp } from "react-icons/io5";

export default function SideMenu() {
  const [open, setOpen] = useState(false);

  const toggleDrawer = (open) => (event) => {
    if (
      event.type === "keydown" &&
      (event.key === "Tab" || event.key === "Shift")
    )
      return;
    setOpen(open);
  };

  const list = () => (
    <Box
      sx={{
        width: 350,
        height: "100%",
        position: "relative",
      }}
      role="presentation"
      onKeyDown={toggleDrawer(false)}
      className="p-5"
    >
      <div className="flex items-center justify-between mb-5">
        <h1 className="font-bold text-3xl text-(--secondary)">3legant.</h1>
        <button onClick={toggleDrawer(false)} className="cursor-pointer hover:opacity-70 transition-opacity">
          <IoCloseSharp className="text-3xl" />
        </button>
      </div>
      {/* links */}
      <ul className="flex flex-col items-start gap-8 font-medium">
        <li className="cursor-pointer hover:text-(--secondary) duration-300">
          Home
        </li>
        <li className="cursor-pointer hover:text-(--secondary) duration-300">
          Shop
        </li>
        <li className="cursor-pointer hover:text-(--secondary) duration-300">
          Product
        </li>
        <li className="cursor-pointer hover:text-(--secondary) duration-300">
          Contact Us
        </li>
      </ul>
    </Box>
  );

  return (
    <div>
      <button
        onClick={toggleDrawer(true)}
        className="size-6 flex items-center justify-center"
      >
        <IoIosMenu className="w-full h-full" />
      </button>
      <Drawer
        anchor="right"
        open={open}
        onClose={toggleDrawer(false)}
        PaperProps={{
          sx: {
            backgroundColor: "rgba(255, 255, 255, 0.923)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            boxShadow: "0 4px 30px rgba(0, 0, 0, 0.1)",
            color: "black",
          },
        }}
      >
        {list()}
      </Drawer>
    </div>
  );
}
