import React from "react";

export default function PostDate({ date }) {
  const day = new Date(date).toLocaleDateString("en-GB", {
    dateStyle: "long",
    timeZone: "UTC",
  });
  return <time dateTime={date}>{day}</time>;
}
