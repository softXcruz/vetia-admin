export const dateFormatter = new Intl.DateTimeFormat("en-US", { dateStyle: "medium" });

// "Today", "12 days", "5 months", "3 years"
export const getAge = (birthDate: Date) => {
    const now = new Date();
    let months =
        (now.getFullYear() - birthDate.getFullYear()) * 12 +
        (now.getMonth() - birthDate.getMonth());
    if (now.getDate() < birthDate.getDate()) months--;

    const plural = (n: number, unit: string) => `${n} ${unit}${n === 1 ? "" : "s"}`;

    if (months >= 12) return plural(Math.floor(months / 12), "year");
    if (months >= 1) return plural(months, "month");

    const days = Math.floor((now.getTime() - birthDate.getTime()) / 86_400_000);
    return days <= 0 ? "Born today" : plural(days, "day");
};

export const formatPhone = (phone: string) =>
    /^(33|55|56|81)\d{8}$/.test(phone)
        ? phone.replace(/(\d{2})(\d{4})(\d{4})/, "$1 $2 $3")
        : phone.replace(/^(\d{3})(\d{3})(\d{4})$/, "$1 $2 $3");

// Function to format the letters
export const normalize = (text: string) =>
    text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();