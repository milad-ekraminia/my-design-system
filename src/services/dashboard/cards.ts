import { getData } from "@/lib/api-method/api-method-functions";

interface OutageParams {
    referenceDate?: string;
    dateType: string;
}
export async function fetchActiveNotificationCount({ referenceDate, dateType }: OutageParams) {
    return await getData({
        endPoint: `${dateType}/active-notification-count`,
        type: "get",
        dataParams: { referenceDate },
    });
}

export async function fetchActivePlannedOutage({ referenceDate, dateType }: OutageParams) {
    return await getData({
        endPoint: `${dateType}/active-planned-outage`,
        type: "get",
        dataParams: { referenceDate },
    });
}

export async function fetchActiveUnplannedOutage({ referenceDate, dateType }: OutageParams) {
    return await getData({
        endPoint: `${dateType}/active-unplanned-outage`,
        type: "get",
        dataParams: { referenceDate },
    });
}

export async function fetchEnergizedOutage({ referenceDate, dateType }: OutageParams) {
    return await getData({
        endPoint: `${dateType}/energized-outage`,
        type: "get",
        dataParams: { referenceDate },
    });
}