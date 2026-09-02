import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Edit3,
  Phone,
  Plus,
  ShieldCheck,
  Trash2,
  UserRound,
  X,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import MainLayout from "../../components/layout/MainLayout";

import {
  getEmergencyContacts,
  addEmergencyContact,
  updateEmergencyContact,
  deleteEmergencyContact,
} from "../../services/emergency.api";

const EMPTY_FORM = {
  name: "",
  phoneNumber: "",
  relation: "",
  isPrimary: false,
};

function EmergencyContacts() {
  const navigate = useNavigate();

  const [contacts, setContacts] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState(EMPTY_FORM);

  // =========================================================
  // LOAD CONTACTS
  // =========================================================

  useEffect(() => {
    let cancelled = false;

    const loadContacts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getEmergencyContacts();

        if (cancelled) return;

        const data = Array.isArray(response?.data) ? response.data : [];

        setContacts(data);
      } catch (err) {
        if (cancelled) return;

        console.error("EMERGENCY CONTACTS ERROR:", err);

        setError(
          err?.response?.data?.message || "Failed to load emergency contacts",
        );
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadContacts();

    return () => {
      cancelled = true;
    };
  }, []);

  // =========================================================
  // OPEN ADD FORM
  // =========================================================

  const handleAdd = () => {
    setEditingId(null);

    setForm({
      ...EMPTY_FORM,
      isPrimary: contacts.length === 0,
    });

    setError("");
    setSuccess("");
    setShowForm(true);
  };

  // =========================================================
  // OPEN EDIT FORM
  // =========================================================

  const handleEdit = (contact) => {
    setEditingId(contact.id);

    setForm({
      name: contact.name || "",
      phoneNumber: contact.phoneNumber || "",
      relation: contact.relation || "",
      isPrimary: Boolean(contact.isPrimary),
    });

    setError("");
    setSuccess("");
    setShowForm(true);
  };

  // =========================================================
  // CLOSE FORM
  // =========================================================

  const closeForm = () => {
    if (saving) return;

    setShowForm(false);
    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  // =========================================================
  // INPUT CHANGE
  // =========================================================

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));

    setError("");
    setSuccess("");
  };

  // =========================================================
  // SAVE CONTACT
  // =========================================================

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    const name = form.name.trim();
    const phoneNumber = form.phoneNumber.trim();
    const relation = form.relation.trim();

    if (!name) {
      setError("Please enter contact name.");
      return;
    }

    if (!phoneNumber) {
      setError("Please enter phone number.");
      return;
    }

    if (!relation) {
      setError("Please enter relationship.");
      return;
    }

    try {
      setSaving(true);

      const payload = {
        name,
        phoneNumber,
        relation,
        isPrimary: form.isPrimary,
      };

      if (editingId) {
        const response = await updateEmergencyContact(editingId, payload);

        const updatedContact = response?.data;

        setContacts((previous) =>
          previous.map((contact) =>
            contact.id === editingId
              ? updatedContact || {
                  ...contact,
                  ...payload,
                }
              : form.isPrimary
                ? {
                    ...contact,
                    isPrimary: false,
                  }
                : contact,
          ),
        );

        setSuccess("Emergency contact updated successfully.");
      } else {
        const response = await addEmergencyContact(payload);

        const createdContact = response?.data;

        if (createdContact) {
          setContacts((previous) => {
            const updated = form.isPrimary
              ? previous.map((contact) => ({
                  ...contact,
                  isPrimary: false,
                }))
              : previous;

            return [createdContact, ...updated];
          });
        }

        setSuccess("Emergency contact added successfully.");
      }

      setShowForm(false);
      setEditingId(null);
      setForm(EMPTY_FORM);
    } catch (err) {
      console.error("SAVE CONTACT ERROR:", err);

      setError(
        err?.response?.data?.message || "Failed to save emergency contact.",
      );
    } finally {
      setSaving(false);
    }
  };

  // =========================================================
  // DELETE CONTACT
  // =========================================================

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this emergency contact?",
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);
      setError("");
      setSuccess("");

      await deleteEmergencyContact(id);

      setContacts((previous) =>
        previous.filter((contact) => contact.id !== id),
      );

      setSuccess("Emergency contact deleted successfully.");
    } catch (err) {
      console.error("DELETE CONTACT ERROR:", err);

      setError(
        err?.response?.data?.message || "Failed to delete emergency contact.",
      );
    } finally {
      setDeletingId(null);
    }
  };

  // =========================================================
  // SET PRIMARY
  // =========================================================

  const handleSetPrimary = async (contact) => {
    if (contact.isPrimary) return;

    try {
      setError("");
      setSuccess("");

      const response = await updateEmergencyContact(contact.id, {
        isPrimary: true,
      });

      const updatedContact = response?.data;

      setContacts((previous) =>
        previous.map((item) => {
          if (item.id === contact.id) {
            return (
              updatedContact || {
                ...item,
                isPrimary: true,
              }
            );
          }

          return {
            ...item,
            isPrimary: false,
          };
        }),
      );

      setSuccess("Primary emergency contact updated.");
    } catch (err) {
      console.error("SET PRIMARY ERROR:", err);

      setError(
        err?.response?.data?.message || "Failed to set primary contact.",
      );
    }
  };

  // =========================================================
  // PAGE
  // =========================================================

  return (
    <MainLayout>
      <div className="mx-auto max-w-4xl">
        {/* =================================================
            HEADER
        ================================================= */}

        <div className="mb-6">
          <button
            type="button"
            onClick={() => navigate("/emergency")}
            className="mb-5 flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-800"
          >
            <ArrowLeft size={17} />
            Back to Emergency
          </button>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Emergency Contacts
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                Manage people who can be contacted during an emergency
              </p>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              disabled={contacts.length >= 5}
              className="flex items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-gray-300"
            >
              <Plus size={18} />
              Add Contact
            </button>
          </div>
        </div>

        {/* =================================================
            CONTACT LIMIT
        ================================================= */}

        <div className="mb-5 flex items-center justify-between rounded-xl bg-gray-50 px-4 py-3">
          <p className="text-sm text-gray-600">Emergency contacts</p>

          <span className="text-sm font-bold text-gray-700">
            {contacts.length} / 5
          </span>
        </div>

        {/* =================================================
            ERROR
        ================================================= */}

        {error && (
          <div className="mb-5 flex items-start justify-between gap-3 rounded-xl bg-red-50 p-4 text-sm text-red-700">
            <span>{error}</span>

            <button
              type="button"
              onClick={() => setError("")}
              className="font-bold"
            >
              ×
            </button>
          </div>
        )}

        {/* =================================================
            SUCCESS
        ================================================= */}

        {success && (
          <div className="mb-5 flex items-start justify-between gap-3 rounded-xl bg-green-50 p-4 text-sm text-green-700">
            <span>{success}</span>

            <button
              type="button"
              onClick={() => setSuccess("")}
              className="font-bold"
            >
              ×
            </button>
          </div>
        )}

        {/* =================================================
            FORM
        ================================================= */}

        {showForm && (
          <section className="mb-6 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  {editingId
                    ? "Edit Emergency Contact"
                    : "Add Emergency Contact"}
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Keep a trusted contact available for emergencies
                </p>
              </div>

              <button
                type="button"
                onClick={closeForm}
                disabled={saving}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-700"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* NAME */}

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter contact name"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-green-500"
                />
              </div>

              {/* PHONE */}

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Phone Number
                </label>

                <input
                  type="tel"
                  name="phoneNumber"
                  value={form.phoneNumber}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-green-500"
                />
              </div>

              {/* RELATION */}

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Relationship
                </label>

                <input
                  type="text"
                  name="relation"
                  value={form.relation}
                  onChange={handleChange}
                  placeholder="Example: Father, Mother, Brother"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-green-500"
                />
              </div>

              {/* PRIMARY */}

              <label className="flex cursor-pointer items-center gap-3 rounded-xl bg-green-50 p-4">
                <input
                  type="checkbox"
                  name="isPrimary"
                  checked={form.isPrimary}
                  onChange={handleChange}
                  className="h-4 w-4 accent-green-600"
                />

                <div>
                  <p className="text-sm font-semibold text-gray-800">
                    Set as primary contact
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    This contact will be used first when SOS is triggered.
                  </p>
                </div>
              </label>

              {/* ACTIONS */}

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 rounded-xl bg-green-600 py-3 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {saving
                    ? "Saving..."
                    : editingId
                      ? "Update Contact"
                      : "Add Contact"}
                </button>

                <button
                  type="button"
                  onClick={closeForm}
                  disabled={saving}
                  className="rounded-xl border border-gray-200 px-6 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                >
                  Cancel
                </button>
              </div>
            </form>
          </section>
        )}

        {/* =================================================
            CONTACT LIST
        ================================================= */}

        {loading ? (
          <div className="space-y-4">
            {Array.from({
              length: 3,
            }).map((_, index) => (
              <div
                key={index}
                className="h-28 animate-pulse rounded-2xl bg-gray-100"
              />
            ))}
          </div>
        ) : contacts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-200 bg-white p-10 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-green-600">
              <UserRound size={30} />
            </div>

            <h2 className="mt-4 font-bold text-gray-800">
              No emergency contacts
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Add a trusted person who can be contacted during an emergency.
            </p>

            <button
              type="button"
              onClick={handleAdd}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700"
            >
              <Plus size={18} />
              Add Contact
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {contacts.map((contact) => (
              <article
                key={contact.id}
                className={`rounded-2xl border bg-white p-5 shadow-sm transition ${
                  contact.isPrimary ? "border-green-200" : "border-gray-100"
                }`}
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  {/* CONTACT INFO */}

                  <div className="flex min-w-0 items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-50 text-green-600">
                      <UserRound size={23} />
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="truncate font-bold text-gray-900">
                          {contact.name}
                        </h3>

                        {contact.isPrimary && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2 py-1 text-[11px] font-bold text-green-700">
                            <ShieldCheck size={12} />
                            Primary
                          </span>
                        )}
                      </div>

                      <p className="mt-1 text-sm text-gray-500">
                        {contact.relation || "Emergency Contact"}
                      </p>

                      <a
                        href={`tel:${contact.phoneNumber}`}
                        className="mt-1 flex items-center gap-1 text-sm font-medium text-green-600 hover:text-green-700"
                      >
                        <Phone size={14} />

                        {contact.phoneNumber}
                      </a>
                    </div>
                  </div>

                  {/* ACTIONS */}

                  <div className="flex flex-wrap gap-2">
                    {!contact.isPrimary && (
                      <button
                        type="button"
                        onClick={() => handleSetPrimary(contact)}
                        className="rounded-lg bg-green-50 px-3 py-2 text-xs font-semibold text-green-700 hover:bg-green-100"
                      >
                        Set Primary
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => handleEdit(contact)}
                      className="flex items-center gap-1 rounded-lg bg-gray-50 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-100"
                    >
                      <Edit3 size={14} />
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(contact.id)}
                      disabled={deletingId === contact.id}
                      className="flex items-center gap-1 rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-100 disabled:opacity-50"
                    >
                      <Trash2 size={14} />

                      {deletingId === contact.id ? "Deleting..." : "Delete"}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
}

export default EmergencyContacts;
