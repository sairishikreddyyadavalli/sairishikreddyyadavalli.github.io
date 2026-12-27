import {
    SiAndroidstudio,
    SiDart,
    SiFirebase,
    SiFlutter,
} from "react-icons/si";
import { IconType } from "react-icons";

export type ProjectProps = {
    id: number;
    name: string;
    description: string;
    technologies: IconType[];
    techNames: string[];
    techLinks: string[];
    github: string;
    demo: string;
    images: string[];
    available: boolean;
};

export const projects = [
    {
        id: 0,
        name: "TraceHub",
        description:
            "TraceHub is an academic lost-and-found mobile application built with Flutter, Dart and Firebase. It provides screens for reporting lost and found items and browsing listings. The public screenshots show only example interfaces without personal contact details.",
        technologies: [SiFlutter, SiDart, SiFirebase, SiAndroidstudio],
        techNames: ["Flutter", "Dart", "Firebase", "Androidstudio"],
        techLinks: ["https://flutter.dev/", "https://dart.dev/", "https://firebase.google.com/", "https://developer.android.com/"],
        github: "https://github.com/Shiva7ganesh/TraceHub",
        demo: "",
        images: ["/projects/tracehub-Add-Found-Item.png", "/projects/tracehub-Add-Lost-Item.png", "/projects/tracehub-Login-Page.png", "/projects/tracehub-Maintenance.png", "/projects/tracehub-Signup-Page.png", "/projects/tracehub-Update.png"],
        available: true,
    },
    // {
    //     id: 1,
    //     name: "",
    //     description: "",
    //     technologies: [SiFlutter, SiDart, SiFirebase, SiAndroidstudio],
    //     techNames: ["Flutter", "Dart", "Firebase", "Androidstudio"],
    //     techLinks: ["https://flutter.dev/", "https://dart.dev/", "https://firebase.google.com/", "https://developer.android.com/"],
    //     github: "",
    //     demo: "",
    //     images: ["./projects/tracehub.png", "./projects/tracehub_dashboard.png", "./projects/tracehub_booking.png"],
    //     available: true,
    // }
];
