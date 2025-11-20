export interface PowerOfAttorney {
    name: string;
    surname: string;
    post: string;
    org_unit: string;
    proxy_sign: string;
    adress: string;
    id: number;
    type: string;
    date_of_issue: Date;
    period_type: string;
    period_from: Date;
    period_to: Date;
    comments: string;
    return: boolean;
    blocked: boolean;
}