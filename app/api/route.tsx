import { NextResponse } from "next/server";
import React from "react";

export const GET = () => {
    return NextResponse.json(
        {
            message: "Hello Jites",
            status: "Off Track this time fuck it."
        }
    )
}
