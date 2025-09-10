import fs from "node:fs/promises";
import path from "node:path";
import { nanoid } from "nanoid";

export const contactsPath = path.resolve( "db", "contacts.json");

async function readContacts() {
  const data = await fs.readFile(contactsPath, "utf8");
  return JSON.parse(data);
}

async function writeContacts(contacts) {
  await fs.writeFile(contactsPath, JSON.stringify(contacts, null, 2), "utf8");
}

async function listContacts() {
  return await readContacts();
}

async function getContactById(contactId) {
  // ...твій код. Повертає об'єкт контакту з таким id. Повертає null, якщо контакт з таким id не знайдений.
  const contacts = await readContacts();
  const result = contacts.find(item => item.id === contactId);
  return result || null;
}

async function removeContact(contactId) {
  // ...твій код. Повертає об'єкт видаленого контакту. Повертає null, якщо контакт з таким id не знайдений.
  const contacts = await readContacts();
  const result = contacts.find((c) => c.id === contactId);
  if (index === -1) return null;
  const [deleted] = contacts.splice(index, 1);
  await writeContacts(contacts);
  return deleted;
}

async function addContact(name, email, phone) {
  // ...твій код. Повертає об'єкт доданого контакту (з id).
  const contacts = await readContacts();
  const newContact = {
    id: nanoid(), name, email, phone,
  };
  contacts.push(newContact);
  await writeContacts(contacts);
  return newContact;
}