"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import type { PortfolioContent } from "@/types/content";

type AdminDashboardProps = {
  initialContent: PortfolioContent;
};

const TABS = [
  "Site",
  "Copy",
  "Projects",
  "Experience",
  "Education",
  "Certificates",
  "Skills",
  "GitHub",
] as const;

type Tab = (typeof TABS)[number];

function newId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      {children}
    </div>
  );
}

function Card({
  title,
  onRemove,
  children,
}: {
  title: string;
  onRemove: () => void;
  children: React.ReactNode;
}) {
  return (
    <article className="space-y-4 rounded-xl border border-border bg-card p-4">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-medium text-foreground">{title}</h3>
        <Button type="button" variant="destructive" size="sm" onClick={onRemove}>
          Remove
        </Button>
      </div>
      {children}
    </article>
  );
}

export function AdminDashboard({ initialContent }: AdminDashboardProps) {
  const [tab, setTab] = React.useState<Tab>("Site");
  const [content, setContent] = React.useState(initialContent);
  const [status, setStatus] = React.useState<string | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [pending, setPending] = React.useState(false);

  async function save() {
    setPending(true);
    setStatus(null);
    setError(null);
    try {
      const response = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content),
      });
      const data = (await response.json()) as {
        error?: string;
        details?: unknown;
      };
      if (!response.ok) {
        setError(data.error ?? "Save failed");
        return;
      }
      setStatus("Saved. Public pages will refresh with the new content.");
    } catch {
      setError("Unable to save content");
    } finally {
      setPending(false);
    }
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    window.location.reload();
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-10 sm:px-6">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Admin</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Update portfolio content without editing code. Changes write to{" "}
            <code className="font-mono text-xs">content/portfolio.json</code>.
          </p>
        </div>
        <div className="flex gap-2">
          <Button type="button" variant="outline" onClick={logout}>
            Log out
          </Button>
          <Button type="button" onClick={save} disabled={pending}>
            {pending ? "Saving…" : "Save changes"}
          </Button>
        </div>
      </header>

      {status ? (
        <p role="status" className="text-sm text-muted-foreground">
          {status}
        </p>
      ) : null}
      {error ? (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      ) : null}

      <div className="flex flex-wrap gap-2">
        {TABS.map((item) => (
          <Button
            key={item}
            type="button"
            size="sm"
            variant={tab === item ? "default" : "outline"}
            onClick={() => setTab(item)}
          >
            {item}
          </Button>
        ))}
      </div>

      <div className="space-y-4">
        {tab === "Site" ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {(
              [
                ["name", "Name"],
                ["title", "SEO title"],
                ["description", "SEO description"],
                ["url", "Site URL"],
                ["ogImage", "OG image path"],
                ["profileImage", "Profile image path"],
                ["profilePortraitImage", "Portrait image path"],
              ] as const
            ).map(([key, label]) => (
              <Field key={key} label={label}>
                <Input
                  value={content.site[key]}
                  onChange={(event) =>
                    setContent((prev) => ({
                      ...prev,
                      site: { ...prev.site, [key]: event.target.value },
                    }))
                  }
                />
              </Field>
            ))}
            {(
              [
                ["github", "GitHub URL"],
                ["linkedin", "LinkedIn URL"],
                ["twitter", "Twitter/X URL"],
                ["email", "Email"],
              ] as const
            ).map(([key, label]) => (
              <Field key={key} label={label}>
                <Input
                  value={content.site.links[key]}
                  onChange={(event) =>
                    setContent((prev) => ({
                      ...prev,
                      site: {
                        ...prev.site,
                        links: {
                          ...prev.site.links,
                          [key]: event.target.value,
                        },
                      },
                    }))
                  }
                />
              </Field>
            ))}
          </div>
        ) : null}

        {tab === "Copy" ? (
          <div className="space-y-4">
            <Field label="Hero role">
              <Input
                value={content.copy.heroRole}
                onChange={(event) =>
                  setContent((prev) => ({
                    ...prev,
                    copy: { ...prev.copy, heroRole: event.target.value },
                  }))
                }
              />
            </Field>
            <Field label="Hero summary">
              <Textarea
                rows={4}
                value={content.copy.heroSummary}
                onChange={(event) =>
                  setContent((prev) => ({
                    ...prev,
                    copy: { ...prev.copy, heroSummary: event.target.value },
                  }))
                }
              />
            </Field>
            <Field label="About paragraphs (one per line)">
              <Textarea
                rows={6}
                value={content.copy.about.join("\n\n")}
                onChange={(event) =>
                  setContent((prev) => ({
                    ...prev,
                    copy: {
                      ...prev.copy,
                      about: event.target.value
                        .split(/\n\s*\n/)
                        .map((part) => part.trim())
                        .filter(Boolean),
                    },
                  }))
                }
              />
            </Field>
          </div>
        ) : null}

        {tab === "Projects" ? (
          <div className="space-y-4">
            {content.projects.map((project, index) => (
              <Card
                key={project.id}
                title={project.title || `Project ${index + 1}`}
                onRemove={() =>
                  setContent((prev) => ({
                    ...prev,
                    projects: prev.projects.filter((item) => item.id !== project.id),
                  }))
                }
              >
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label="Title">
                    <Input
                      value={project.title}
                      onChange={(event) =>
                        setContent((prev) => ({
                          ...prev,
                          projects: prev.projects.map((item) =>
                            item.id === project.id
                              ? { ...item, title: event.target.value }
                              : item,
                          ),
                        }))
                      }
                    />
                  </Field>
                  <Field label="Image path">
                    <Input
                      value={project.image}
                      onChange={(event) =>
                        setContent((prev) => ({
                          ...prev,
                          projects: prev.projects.map((item) =>
                            item.id === project.id
                              ? { ...item, image: event.target.value }
                              : item,
                          ),
                        }))
                      }
                    />
                  </Field>
                  <Field label="Description">
                    <Textarea
                      rows={3}
                      value={project.description}
                      onChange={(event) =>
                        setContent((prev) => ({
                          ...prev,
                          projects: prev.projects.map((item) =>
                            item.id === project.id
                              ? { ...item, description: event.target.value }
                              : item,
                          ),
                        }))
                      }
                    />
                  </Field>
                  <Field label="Tags (comma separated)">
                    <Input
                      value={project.tags.join(", ")}
                      onChange={(event) =>
                        setContent((prev) => ({
                          ...prev,
                          projects: prev.projects.map((item) =>
                            item.id === project.id
                              ? {
                                  ...item,
                                  tags: event.target.value
                                    .split(",")
                                    .map((tag) => tag.trim())
                                    .filter(Boolean),
                                }
                              : item,
                          ),
                        }))
                      }
                    />
                  </Field>
                  <Field label="Live URL">
                    <Input
                      value={project.liveUrl ?? ""}
                      onChange={(event) =>
                        setContent((prev) => ({
                          ...prev,
                          projects: prev.projects.map((item) =>
                            item.id === project.id
                              ? { ...item, liveUrl: event.target.value || undefined }
                              : item,
                          ),
                        }))
                      }
                    />
                  </Field>
                  <Field label="Repo URL">
                    <Input
                      value={project.repoUrl ?? ""}
                      onChange={(event) =>
                        setContent((prev) => ({
                          ...prev,
                          projects: prev.projects.map((item) =>
                            item.id === project.id
                              ? { ...item, repoUrl: event.target.value || undefined }
                              : item,
                          ),
                        }))
                      }
                    />
                  </Field>
                  <label className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={Boolean(project.featured)}
                      onChange={(event) =>
                        setContent((prev) => ({
                          ...prev,
                          projects: prev.projects.map((item) =>
                            item.id === project.id
                              ? { ...item, featured: event.target.checked }
                              : item,
                          ),
                        }))
                      }
                    />
                    Featured on home
                  </label>
                </div>
              </Card>
            ))}
            <Button
              type="button"
              variant="outline"
              onClick={() =>
                setContent((prev) => ({
                  ...prev,
                  projects: [
                    ...prev.projects,
                    {
                      id: newId(),
                      title: "New project",
                      description: "Short description",
                      image: "/assets/projects/placeholder.svg",
                      tags: [],
                      featured: false,
                    },
                  ],
                }))
              }
            >
              Add project
            </Button>
          </div>
        ) : null}

        {tab === "Experience" ? (
          <ListEditor
            items={content.experiences}
            onChange={(experiences) =>
              setContent((prev) => ({ ...prev, experiences }))
            }
            createItem={() => ({
              id: newId(),
              company: "Company",
              role: "Role",
              location: "Location",
              startDate: "2025",
              endDate: "Present",
              description: ["Impact bullet"],
              technologies: [],
            })}
            renderFields={(item, update) => (
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Role">
                  <Input
                    value={item.role}
                    onChange={(e) => update({ role: e.target.value })}
                  />
                </Field>
                <Field label="Company">
                  <Input
                    value={item.company}
                    onChange={(e) => update({ company: e.target.value })}
                  />
                </Field>
                <Field label="Location">
                  <Input
                    value={item.location}
                    onChange={(e) => update({ location: e.target.value })}
                  />
                </Field>
                <Field label="Start">
                  <Input
                    value={item.startDate}
                    onChange={(e) => update({ startDate: e.target.value })}
                  />
                </Field>
                <Field label="End">
                  <Input
                    value={item.endDate}
                    onChange={(e) => update({ endDate: e.target.value })}
                  />
                </Field>
                <Field label="Technologies (comma separated)">
                  <Input
                    value={item.technologies.join(", ")}
                    onChange={(e) =>
                      update({
                        technologies: e.target.value
                          .split(",")
                          .map((v) => v.trim())
                          .filter(Boolean),
                      })
                    }
                  />
                </Field>
                <Field label="Bullets (one per line)">
                  <Textarea
                    rows={4}
                    value={item.description.join("\n")}
                    onChange={(e) =>
                      update({
                        description: e.target.value
                          .split("\n")
                          .map((v) => v.trim())
                          .filter(Boolean),
                      })
                    }
                  />
                </Field>
              </div>
            )}
            title={(item) => item.role}
          />
        ) : null}

        {tab === "Education" ? (
          <ListEditor
            items={content.education}
            onChange={(education) => setContent((prev) => ({ ...prev, education }))}
            createItem={() => ({
              id: newId(),
              institution: "Institution",
              degree: "Degree",
              field: "Field",
              startDate: "2020",
              endDate: "2024",
              description: "",
            })}
            title={(item) => item.degree}
            renderFields={(item, update) => (
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Degree">
                  <Input
                    value={item.degree}
                    onChange={(e) => update({ degree: e.target.value })}
                  />
                </Field>
                <Field label="Institution">
                  <Input
                    value={item.institution}
                    onChange={(e) => update({ institution: e.target.value })}
                  />
                </Field>
                <Field label="Field / place">
                  <Input
                    value={item.field}
                    onChange={(e) => update({ field: e.target.value })}
                  />
                </Field>
                <Field label="Start">
                  <Input
                    value={item.startDate}
                    onChange={(e) => update({ startDate: e.target.value })}
                  />
                </Field>
                <Field label="End">
                  <Input
                    value={item.endDate}
                    onChange={(e) => update({ endDate: e.target.value })}
                  />
                </Field>
                <Field label="Notes">
                  <Input
                    value={item.description ?? ""}
                    onChange={(e) => update({ description: e.target.value })}
                  />
                </Field>
              </div>
            )}
          />
        ) : null}

        {tab === "Certificates" ? (
          <ListEditor
            items={content.certificates}
            onChange={(certificates) =>
              setContent((prev) => ({ ...prev, certificates }))
            }
            createItem={() => ({
              id: newId(),
              title: "Certificate",
              issuer: "Issuer",
              date: "",
              credentialUrl: "",
            })}
            title={(item) => item.title}
            renderFields={(item, update) => (
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Title">
                  <Input
                    value={item.title}
                    onChange={(e) => update({ title: e.target.value })}
                  />
                </Field>
                <Field label="Issuer">
                  <Input
                    value={item.issuer}
                    onChange={(e) => update({ issuer: e.target.value })}
                  />
                </Field>
                <Field label="Date">
                  <Input
                    value={item.date ?? ""}
                    onChange={(e) => update({ date: e.target.value || undefined })}
                  />
                </Field>
                <Field label="Credential URL">
                  <Input
                    value={item.credentialUrl ?? ""}
                    onChange={(e) =>
                      update({ credentialUrl: e.target.value || undefined })
                    }
                  />
                </Field>
              </div>
            )}
          />
        ) : null}

        {tab === "Skills" ? (
          <ListEditor
            items={content.skills}
            onChange={(skills) => setContent((prev) => ({ ...prev, skills }))}
            createItem={() => ({
              id: newId(),
              name: "Skill",
              category: "tools" as const,
              level: "intermediate" as const,
            })}
            title={(item) => item.name}
            renderFields={(item, update) => (
              <div className="grid gap-3 sm:grid-cols-3">
                <Field label="Name">
                  <Input
                    value={item.name}
                    onChange={(e) => update({ name: e.target.value })}
                  />
                </Field>
                <Field label="Category">
                  <select
                    className={cn(
                      "h-8 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm",
                    )}
                    value={item.category}
                    onChange={(e) =>
                      update({
                        category: e.target.value as typeof item.category,
                      })
                    }
                  >
                    {[
                      "frontend",
                      "backend",
                      "database",
                      "devops",
                      "tools",
                      "other",
                    ].map((value) => (
                      <option key={value} value={value}>
                        {value}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Level">
                  <select
                    className={cn(
                      "h-8 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm",
                    )}
                    value={item.level}
                    onChange={(e) =>
                      update({ level: e.target.value as typeof item.level })
                    }
                  >
                    {["beginner", "intermediate", "advanced", "expert"].map(
                      (value) => (
                        <option key={value} value={value}>
                          {value}
                        </option>
                      ),
                    )}
                  </select>
                </Field>
              </div>
            )}
          />
        ) : null}

        {tab === "GitHub" ? (
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Username">
              <Input
                value={content.github.username}
                onChange={(e) =>
                  setContent((prev) => ({
                    ...prev,
                    github: { ...prev.github, username: e.target.value },
                  }))
                }
              />
            </Field>
            {(
              [
                ["repositories", "Repositories"],
                ["followers", "Followers"],
                ["following", "Following"],
                ["contributions", "Contributions"],
              ] as const
            ).map(([key, label]) => (
              <Field key={key} label={label}>
                <Input
                  type="number"
                  min={0}
                  value={content.github[key]}
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      github: {
                        ...prev.github,
                        [key]: Number(e.target.value) || 0,
                      },
                    }))
                  }
                />
              </Field>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}

function ListEditor<T extends { id: string }>({
  items,
  onChange,
  createItem,
  renderFields,
  title,
}: {
  items: T[];
  onChange: (items: T[]) => void;
  createItem: () => T;
  renderFields: (item: T, update: (patch: Partial<T>) => void) => React.ReactNode;
  title: (item: T) => string;
}) {
  return (
    <div className="space-y-4">
      {items.map((item, index) => (
        <Card
          key={item.id}
          title={title(item) || `Item ${index + 1}`}
          onRemove={() => onChange(items.filter((entry) => entry.id !== item.id))}
        >
          {renderFields(item, (patch) =>
            onChange(
              items.map((entry) =>
                entry.id === item.id ? { ...entry, ...patch } : entry,
              ),
            ),
          )}
        </Card>
      ))}
      <Button type="button" variant="outline" onClick={() => onChange([...items, createItem()])}>
        Add item
      </Button>
    </div>
  );
}
