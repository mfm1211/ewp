import type { PowerOfAttorney } from "../models/PowerOfAttorney";

export function getList(): PowerOfAttorney[] {
  return [
    {
      id: 1,
      name: "Jan",
      surname: "Kowalski",
      post: "Manager",
      org_unit: "Finance Department",
      proxy_sign: "Full",
      adress: "Warsaw, Poland",
      type: "General",
      date_of_issue: new Date("2024-01-15"),
      period_type: "Fixed",
      period_from: new Date("2024-01-15"),
      period_to: new Date("2024-12-31"),
      comments: "",
      return: false,
      blocked: false
    },
    {
      id: 2,
      name: "Anna",
      surname: "Nowak",
      post: "Senior Specialist",
      org_unit: "HR Department",
      proxy_sign: "Limited",
      adress: "Kraków, Poland",
      type: "Specific",
      date_of_issue: new Date("2023-11-05"),
      period_type: "Unlimited",
      period_from: new Date("2023-11-05"),
      period_to: new Date(""),
      comments: "",
      return: true,
      blocked: false
    },
    {
      id: 3,
      name: "Piotr",
      surname: "Zieliński",
      post: "Director",
      org_unit: "Operations",
      proxy_sign: "Full",
      adress: "Gdańsk, Poland",
      type: "General",
      date_of_issue: new Date("2024-03-01"),
      period_type: "Fixed",
      period_from: new Date("2024-03-01"),
      period_to: new Date("2025-03-01"),
      comments: "",
      return: false,
      blocked: true
    },
  ];
}

export function getDetails(): PowerOfAttorney {
  return {
    id: 1,
    name: "Jan",
    surname: "Kowalski",
    post: "Manager",
    org_unit: "Finance Department",
    proxy_sign: "Full",
    adress: "Warsaw, Poland",
    type: "General",
    date_of_issue: new Date("2024-01-15"),
    period_type: "Fixed",
    period_from: new Date("2024-01-15"),
    period_to: new Date("2024-12-31"),  
    comments: "",
    return: false,
    blocked: false
  };
}

