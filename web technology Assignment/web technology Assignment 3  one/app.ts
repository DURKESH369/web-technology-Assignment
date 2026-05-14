// TypeScript Version

window.onload = (): void => {
    console.log("Portfolio Website Loaded");
};

document.addEventListener("DOMContentLoaded", (): void => {

    const form = document.getElementById(
        "contactForm"
    ) as HTMLFormElement;

    form.addEventListener("submit", (event: Event): void => {

        event.preventDefault();

        const name = (
            document.getElementById("name") as HTMLInputElement
        ).value.trim();

        const email = (
            document.getElementById("email") as HTMLInputElement
        ).value.trim();

        const message = (
            document.getElementById("message") as HTMLTextAreaElement
        ).value.trim();

        if (name === "" || email === "" || message === "") {

            alert("Please fill all fields");

        } else {

            alert(
                `Thank you ${name}! Your message has been sent.`
            );

            form.reset();
        }

    });

});