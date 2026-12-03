const today = new Date();

today.setHours(0, 0, 0, 0);

const currentMonth = today.getMonth();

for (const member of members) {
    const birthDate = new Date(member.birthDate);

    if (birthDate.getMonth() === currentMonth) {
        const nextBirthday = new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate());
        const name = member.firstName + " " + member.lastName;

        if (nextBirthday < today) {
            console.log(name + ": syntymäpäivä meni jo");
        } else {
            const daysLeft = Math.ceil((nextBirthday - today) / (1000 * 60 * 60 * 24));
            console.log(name + ": syntymäpäivään " + daysLeft + " päivää");
        }
    }
}