
export default function WhatsAppButton() {
    const phoneNumber = "919974997449"; // Replace with your WhatsApp number
    const message = "Hello! I'd like to know more about your services.";

    return (
        <a
            href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with us on WhatsApp"
            className="fixed bottom-6 right-6 z-[9999] flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-green-900/20 transition-all duration-300 hover:scale-110 hover:bg-[#20bd5a] sm:bottom-8 sm:right-8 animate-bounce"
        >
            <svg
                viewBox="0 0 32 32"
                className="h-6 w-6 fill-current"
                aria-hidden="true"
            >
                <path d="M16 .5C7.45.5.5 7.42.5 15.95c0 2.72.72 5.38 2.08 7.73L.4 31.5l8.02-2.1a15.5 15.5 0 0 0 7.57 1.96h.01c8.54 0 15.5-6.93 15.5-15.46C31.5 7.38 24.55.5 16 .5Zm0 28.25c-2.32 0-4.6-.62-6.6-1.8l-.47-.28-4.76 1.25 1.27-4.62-.3-.48a12.7 12.7 0 0 1-1.95-6.87C3.19 8.94 8.94 3.2 16 3.2s12.8 5.73 12.8 12.76S23.06 28.75 16 28.75Zm7.02-9.57c-.38-.19-2.23-1.1-2.58-1.22-.35-.13-.6-.19-.85.19-.25.38-.98 1.22-1.2 1.47-.22.25-.44.28-.82.1-.38-.19-1.6-.59-3.05-1.88-1.13-1-1.9-2.23-2.12-2.61-.22-.38-.02-.59.17-.77.17-.17.38-.44.57-.66.19-.22.25-.38.38-.63.13-.25.06-.47-.03-.66-.1-.19-.85-2.04-1.17-2.8-.31-.73-.62-.63-.85-.64h-.72c-.25 0-.66.1-1.01.47-.35.38-1.33 1.3-1.33 3.15s1.36 3.66 1.55 3.91c.19.25 2.67 4.07 6.47 5.71.9.39 1.6.62 2.15.8.9.28 1.72.24 2.37.14.72-.11 2.23-.91 2.55-1.79.31-.88.31-1.63.22-1.79-.1-.16-.35-.25-.73-.44Z" />
            </svg>
        </a>
    );
}
