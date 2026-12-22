import { Department } from "./department";

export interface Employee {
    empId?: number;
    firstName: string;
    lastName:string;
    designation:string;
    email:string;
    location:string;
    salary:number;
    joiningDate:string;
    department : Department
}
