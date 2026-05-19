export interface Course {
    id: number;
    slug: string; // We will use ID as string for slug
    title: string; // Mapped from firstName + lastName
    description: string; // Mapped from company.title + company.name
    thumbnail: string; // Mapped from image
    category: string; // Mapped from company.department
    details: {
        instructor: string;
        email: string;
        phone: string;
        university: string;
    }
}

// Raw response from DummyJSON for type safety
export interface DummyUser {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    image: string;
    university: string;
    company: {
        department: string;
        name: string;
        title: string;
    };
}
