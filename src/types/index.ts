import type { Course } from "../models/Course"

export type CourseRowProps = {
    course:Course;
}

export type SearcherProps = {
    search: string;
    setSearch: (value: string) => void;
    text:string;
}

export type CourseListProps = {
    courses:Course[];
}

export type StudentsListByCourseProps = {
    courseId: number;
};

export type GenericPaginationProps = {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
    maxVisibleButtons?: number;
}