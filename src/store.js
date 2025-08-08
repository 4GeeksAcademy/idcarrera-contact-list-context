const getState = ({ getStore, getActions, setStore }) => {
    return {
        store: {
            contacts: []
        },
        actions: {
            loadContacts: async () => {
    try {
        const resp = await fetch("https://playground.4geeks.com/contact/agendas/idcarrera-Contacts/contacts");

        if (resp.status === 404) {
            console.warn("La agenda no existe. Creando...");
            await getActions().createAgenda();
            return;
        }

        if (!resp.ok) throw new Error("Error al cargar contactos");

        const data = await resp.json();
        setStore({ contacts: data.contacts });
    } catch (err) {
        console.error(err);
    }
            },
            addContact: async (newContact) => {
                await fetch("https://playground.4geeks.com/contact/agendas/idcarrera-Contacts/contacts", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(newContact)
                });
                getActions().loadContacts();
            },
            deleteContact: async (id) => {
                await fetch(`https://playground.4geeks.com/contact/agendas/idcarrera-Contacts/contacts/${id}`, {
                    method: "DELETE"
                });
                getActions().loadContacts();
            },
            createAgenda: async () => {
    const resp = await fetch("https://playground.4geeks.com/contact/agendas/idcarrera-Contacts", {
        method: "POST",
        headers: { "Content-Type": "application/json" }
    });
    if (!resp.ok) throw new Error("No se pudo crear la agenda");
    console.log("Agenda creada");
}
        }
    };
};

export default getState;