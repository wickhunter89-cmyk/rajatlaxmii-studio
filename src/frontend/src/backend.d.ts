import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type SubmitResult = {
    __kind__: "ok";
    ok: bigint;
} | {
    __kind__: "err";
    err: string;
};
export interface Appointment {
    id: bigint;
    service: string;
    status: string;
    date: string;
    name: string;
    createdAt: bigint;
    time: string;
    phone: string;
}
export type UpdateResult = {
    __kind__: "ok";
    ok: null;
} | {
    __kind__: "err";
    err: string;
};
export interface backendInterface {
    getAppointmentById(id: bigint): Promise<Appointment | null>;
    getAppointments(): Promise<Array<Appointment>>;
    submitAppointment(name: string, phone: string, service: string, date: string, time: string): Promise<SubmitResult>;
    updateAppointmentStatus(id: bigint, status: string): Promise<UpdateResult>;
}
