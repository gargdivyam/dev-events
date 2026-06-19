import { Event } from "@/database";
import { IEvent } from "@/database/event.model";
import connectDB from "@/lib/mongodb";
import { NextRequest, NextResponse } from "next/server";4

type RouteParams = {
    params: Promise<{slug: string;}>
};

export async function GET(req: NextRequest, {params}: RouteParams): Promise<NextResponse> {
    try{
        await connectDB();
        const {slug} = await params;
        const event: IEvent | null = await Event.findOne({slug}).lean();

        if(!event){
            return NextResponse.json({message:`Event with ${slug} not found`}, {status: 404});
        }

        return NextResponse.json({message: 'Event fetched successfully', event}, {status: 200});

    }catch(e){
        return NextResponse.json({message: 'Event Fetching Failed', error: e}, {status: 500});
    }
}