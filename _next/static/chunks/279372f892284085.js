(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 75254, e => {
    "use strict";
    var t = e.i(71645);
    let r = (...e) => e.filter((e, t, r) => !!e && "" !== e.trim() && r.indexOf(e) === t).join(" ").trim(),
        a = e => {
            let t = e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, t, r) => r ? r.toUpperCase() : t.toLowerCase());
            return t.charAt(0).toUpperCase() + t.slice(1)
        };
    var s = {
        xmlns: "http://www.w3.org/2000/svg",
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 2,
        strokeLinecap: "round",
        strokeLinejoin: "round"
    };
    let i = (0, t.forwardRef)(({
            color: e = "currentColor",
            size: a = 24,
            strokeWidth: i = 2,
            absoluteStrokeWidth: n,
            className: l = "",
            children: o,
            iconNode: d,
            ...c
        }, u) => (0, t.createElement)("svg", {
            ref: u,
            ...s,
            width: a,
            height: a,
            stroke: e,
            strokeWidth: n ? 24 * Number(i) / Number(a) : i,
            className: r("lucide", l),
            ...!o && !(e => {
                for (let t in e)
                    if (t.startsWith("aria-") || "role" === t || "title" === t) return !0;
                return !1
            })(c) && {
                "aria-hidden": "true"
            },
            ...c
        }, [...d.map(([e, r]) => (0, t.createElement)(e, r)), ...Array.isArray(o) ? o : [o]])),
        n = (e, s) => {
            let n = (0, t.forwardRef)(({
                className: n,
                ...l
            }, o) => (0, t.createElement)(i, {
                ref: o,
                iconNode: s,
                className: r(`lucide-${a(e).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`, `lucide-${e}`, n),
                ...l
            }));
            return n.displayName = a(e), n
        };
    e.s(["default", () => n], 75254)
}, 37727, e => {
    "use strict";
    let t = (0, e.i(75254).default)("x", [
        ["path", {
            d: "M18 6 6 18",
            key: "1bl5f8"
        }],
        ["path", {
            d: "m6 6 12 12",
            key: "d8bk6v"
        }]
    ]);
    e.s(["X", () => t], 37727)
}, 13293, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(71645);
    let a = (0, e.i(75254).default)("menu", [
        ["path", {
            d: "M4 5h16",
            key: "1tepv9"
        }],
        ["path", {
            d: "M4 12h16",
            key: "1lakjw"
        }],
        ["path", {
            d: "M4 19h16",
            key: "1djgab"
        }]
    ]);
    var s = e.i(37727);

    function i() {
        let [e, i] = (0, r.useState)(!1), [n, l] = (0, r.useState)(""), [o, d] = (0, r.useState)(!1);
        (0, r.useEffect)(() => {
            let e = () => {
                for (let e of (i(window.scrollY > 30), ["about", "projects", "chat", "experience", "gallery", "contact"])) {
                    let t = document.getElementById(e);
                    if (!t) continue;
                    let r = t.getBoundingClientRect();
                    r.top <= 140 && r.bottom >= 140 && l(e)
                }
            };
            return window.addEventListener("scroll", e), () => window.removeEventListener("scroll", e)
        }, []);
        let c = e => {
                let t = document.getElementById(e);
                t && (t.scrollIntoView({
                    behavior: "smooth"
                }), d(!1))
            },
            u = [{
                id: "about",
                label: "About"
            }, {
                id: "projects",
                label: "Projects"
            }, {
                id: "chat",
                label: "AI Assistant"
            }, {
                id: "experience",
                label: "Experience"
            }, {
                id: "gallery",
                label: "Gallery"
            }, {
                id: "contact",
                label: "Contact"
            }];
        return (0, t.jsx)("header", {
            className: "fixed top-0 left-0 right-0 z-50 flex justify-center px-4",
            children: (0, t.jsxs)("div", {
                className: `
        mt-4 w-full max-w-7xl rounded-2xl transition-all duration-500
        ${e?"bg-black/40 backdrop-blur-xl border border-white/10 shadow-[0_10px_40px_rgba(124,58,237,0.15)]":"bg-transparent"}
        `,
                children: [(0, t.jsxs)("nav", {
                    className: "px-6 py-4 flex items-center justify-between",
                    children: [(0, t.jsxs)("div", {
                        onClick: () => c("about"),
                        className: "cursor-pointer relative group",
                        children: [(0, t.jsx)("span", {
                            className: " text-xl font-bold tracking-tight bg-gradient-to-r  from-[hsl(var(--luxury-purple-1))] via-[hsl(var(--luxury-purple-2))] to-[hsl(var(--luxury-purple-3))] bg-clip-text  animate-gradient-x ",
                            style: {
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                backgroundClip: "text",
                                color: "transparent"
                            },
                            children: "Samir"
                        }), (0, t.jsx)("span", {
                            className: " absolute inset-0 blur-xl opacity-0 group-hover:opacity-60 transition bg-gradient-to-r  from-[hsl(var(--luxury-purple-1))] to-[hsl(var(--luxury-purple-3))] "
                        })]
                    }), (0, t.jsx)("div", {
                        className: "hidden md:flex items-center gap-8",
                        children: u.map(e => (0, t.jsxs)("button", {
                            onClick: () => c(e.id),
                            className: `
                relative text-sm font-medium transition-all duration-300
                ${n===e.id?"text-white":"text-white/60 hover:text-white"}
                `,
                            children: [e.label, (0, t.jsx)("span", {
                                className: `
                  absolute -bottom-2 left-0 right-0 h-[2px] rounded-full
                  transition-all duration-300
                  ${n===e.id?"opacity-100 bg-gradient-to-r from-[hsl(var(--luxury-purple-1))] to-[hsl(var(--luxury-purple-3))]":"opacity-0"}
                  `
                            })]
                        }, e.id))
                    }), (0, t.jsxs)("div", {
                        className: "flex items-center gap-4",
                        children: [(0, t.jsx)("button", {
                            onClick: () => c("contact"),
                            className: " hidden md:inline-flex neon-btn px-6 py-2 text-sm shadow-[0_0_20px_rgba(124,58,237,0.25)] ",
                            children: "Hire Me"
                        }), (0, t.jsx)("button", {
                            className: "md:hidden text-white",
                            onClick: () => d(!o),
                            children: o ? (0, t.jsx)(s.X, {
                                size: 22
                            }) : (0, t.jsx)(a, {
                                size: 22
                            })
                        })]
                    })]
                }), o && (0, t.jsxs)("div", {
                    className: " md:hidden px-6 pb-6 pt-4 border-t border-white/10 bg-black/70 backdrop-blur-xl rounded-b-2xl space-y-4 animate-fade-in ",
                    children: [u.map(e => (0, t.jsx)("button", {
                        onClick: () => c(e.id),
                        className: "block w-full text-left text-white/80 hover:text-white transition",
                        children: e.label
                    }, e.id)), (0, t.jsx)("button", {
                        onClick: () => c("contact"),
                        className: "neon-btn w-full mt-3",
                        children: "Hire Me"
                    })]
                })]
            })
        })
    }
    e.s(["Header", () => i], 13293)
}, 31287, e => {
    "use strict";
    var t = e.i(43476);
    let r = (0, e.i(75254).default)("arrow-right", [
        ["path", {
            d: "M5 12h14",
            key: "1ays0h"
        }],
        ["path", {
            d: "m12 5 7 7-7 7",
            key: "xquz4c"
        }]
    ]);
    var a = e.i(71645);

    function s() {
        let [e, s] = (0, a.useState)(!1), i = e => {
            let t = document.getElementById(e);
            t && t.scrollIntoView({
                behavior: "smooth"
            })
        };
        return (0, t.jsx)("section", {
            className: "min-h-screen flex items-center justify-center px-6 pt-20 bg-background",
            children: (0, t.jsxs)("div", {
                className: "max-w-4xl mx-auto text-center space-y-8 fade-in",
                children: [(0, t.jsx)("div", {
                    className: "flex justify-center mb-4",
                    children: (0, t.jsxs)("div", {
                        className: "relative w-40 h-40 md:w-48 md:h-48",
                        children: [(0, t.jsx)("div", {
                            className: "absolute inset-0 rounded-full blur-2xl opacity-60",
                            style: {
                                background: `radial-gradient(circle,
                  hsla(var(--luxury-purple-1),0.35) 0%,
                  transparent 70%)`
                            }
                        }), (0, t.jsx)("div", {
                            className: "absolute inset-0 rounded-full border",
                            style: {
                                borderColor: "rgba(124,58,237,0.35)",
                                boxShadow: `
                  0 0 60px rgba(124,58,237,0.25),
                  inset 0 0 40px rgba(255,255,255,0.05)
                `
                            }
                        }), (0, t.jsx)("div", {
                            className: "absolute inset-0 rounded-full overflow-hidden bg-secondary",
                            children: e ? (0, t.jsx)("div", {
                                className: "w-full h-full bg-secondary flex items-center justify-center",
                                children: (0, t.jsx)("svg", {
                                    className: "w-20 h-20 text-muted-foreground",
                                    fill: "currentColor",
                                    viewBox: "0 0 24 24",
                                    children: (0, t.jsx)("path", {
                                        d: "M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"
                                    })
                                })
                            }) : (0, t.jsx)("img", {
                                src: "../images/IMG_5288.jpg",
                                alt: "Samir Gajjar - Full Stack Generative AI Engineer",
                                className: "w-full h-full object-cover",
                                onError: () => s(!0)
                            })
                        })]
                    })
                }), (0, t.jsxs)("div", {
                    className: "space-y-4",
                    children: [(0, t.jsx)("h1", {
                        className: "text-7xl md:text-8xl font-bold leading-tight tracking-tighter",
                        children: (0, t.jsx)("span", {
                            className: "bg-clip-text text-transparent",
                            style: {
                                backgroundImage: `linear-gradient(135deg,
                  hsl(var(--foreground)) 0%,
                  hsl(var(--luxury-purple-2)) 120%)`
                            },
                            children: "Samir Gajjar"
                        })
                    }), (0, t.jsx)("h2", {
                        className: "text-2xl md:text-3xl font-light text-muted-foreground tracking-wide",
                        children: "Full Stack Generative AI Engineer"
                    })]
                }), (0, t.jsx)("p", {
                    className: "text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed",
                    children: "Building production-ready AI systems and intelligent full-stack applications. Specializing in generative AI, RAG pipelines, and real-world AI deployment."
                }), (0, t.jsx)("div", {
                    className: "flex justify-center",
                    children: (0, t.jsx)("div", {
                        className: "px-5 py-2 rounded-full text-sm font-medium text-muted-foreground",
                        style: {
                            border: "1px solid rgba(124,58,237,0.35)",
                            background: "rgba(124,58,237,0.08)",
                            backdropFilter: "blur(10px)"
                        },
                        children: "Final Year IT Engineer • Generative AI Intern • Open to AI Roles & Freelance"
                    })
                }), (0, t.jsxs)("div", {
                    className: "flex flex-col sm:flex-row gap-4 justify-center items-center pt-8",
                    children: [(0, t.jsxs)("button", {
                        onClick: () => i("chat"),
                        className: "neon-btn group flex items-center gap-2",
                        children: ["Talk to My AI", (0, t.jsx)(r, {
                            size: 18,
                            className: "group-hover:translate-x-1 transition-transform"
                        })]
                    }), (0, t.jsx)("button", {
                        onClick: () => i("projects"),
                        className: "glass-card px-8 py-3 font-semibold rounded-xl transition-all hover:scale-[1.03]",
                        children: "View Projects"
                    }), (0, t.jsx)("button", {
                        onClick: () => i("contact"),
                        className: "glass-card px-8 py-3 font-semibold rounded-xl transition-all hover:scale-[1.03]",
                        children: "Hire Me"
                    })]
                }), (0, t.jsxs)("div", {
                    className: "pt-10 space-y-4",
                    children: [(0, t.jsx)("p", {
                        className: "text-xs text-muted-foreground uppercase tracking-widest font-semibold",
                        children: "Technologies"
                    }), (0, t.jsx)("div", {
                        className: "flex flex-wrap justify-center gap-3",
                        children: ["Gemini", "LangChain", "Qdrant", "MERN", "Python", "React"].map(e => (0, t.jsx)("span", {
                            className: "px-4 py-2 rounded-full text-sm font-medium text-muted-foreground border border-border hover:shadow-[0_0_20px_rgba(124,58,237,0.25)] hover:border-purple-500/40 transition-all",
                            children: e
                        }, e))
                    })]
                }), (0, t.jsx)("div", {
                    className: "pt-14 flex justify-center",
                    children: (0, t.jsx)("div", {
                        className: "animate-bounce",
                        children: (0, t.jsx)("svg", {
                            className: "w-6 h-6 text-muted-foreground",
                            fill: "none",
                            stroke: "currentColor",
                            viewBox: "0 0 24 24",
                            children: (0, t.jsx)("path", {
                                strokeLinecap: "round",
                                strokeLinejoin: "round",
                                strokeWidth: 2,
                                d: "M19 14l-7 7m0 0l-7-7m7 7V3"
                            })
                        })
                    })
                })]
            })
        })
    }
    e.s(["HeroSection", () => s], 31287)
}, 48032, e => {
    "use strict";
    var t = e.i(43476);

    function r() {
        return (0, t.jsx)("section", {
            id: "about",
            className: "py-28 px-6 bg-background",
            children: (0, t.jsxs)("div", {
                className: "max-w-6xl mx-auto space-y-20",
                children: [(0, t.jsxs)("div", {
                    className: "text-center space-y-4",
                    children: [(0, t.jsx)("h2", {
                        className: "text-5xl md:text-6xl font-bold tracking-tight",
                        children: "About"
                    }), (0, t.jsx)("div", {
                        className: "h-[2px] w-16 mx-auto rounded-full",
                        style: {
                            background: `linear-gradient(90deg,
              transparent,
              hsl(var(--luxury-purple-2)),
              transparent)`
                        }
                    })]
                }), (0, t.jsxs)("div", {
                    className: "max-w-3xl mx-auto text-center space-y-6",
                    children: [(0, t.jsx)("p", {
                        className: "text-lg text-muted-foreground leading-relaxed",
                        children: "Final-year Information Technology engineer focused on building real-world AI systems — not experiments. I specialize in developing production-ready generative AI applications that combine strong backend architecture with intelligent user experiences."
                    }), (0, t.jsx)("p", {
                        className: "text-lg text-muted-foreground leading-relaxed",
                        children: "My work spans agentic RAG systems, voice-based AI automation, and full-stack AI platforms. I focus on deploying scalable systems using modern AI infrastructure including vector databases, LLM orchestration frameworks, and real-time interfaces."
                    }), (0, t.jsx)("div", {
                        className: "flex justify-center pt-4",
                        children: (0, t.jsx)("div", {
                            className: "px-5 py-2 rounded-full text-sm font-medium",
                            style: {
                                border: "1px solid rgba(124,58,237,0.35)",
                                background: "rgba(124,58,237,0.08)",
                                backdropFilter: "blur(10px)"
                            },
                            children: "Building AI systems that actually get used."
                        })
                    })]
                }), (0, t.jsx)("div", {
                    className: "grid md:grid-cols-2 lg:grid-cols-4 gap-6 pt-10",
                    children: [{
                        title: "Production AI Systems",
                        desc: "Built and deployed real-world generative AI applications"
                    }, {
                        title: "Agentic RAG Architectures",
                        desc: "Multi-step reasoning with semantic retrieval pipelines"
                    }, {
                        title: "Full-Stack AI Engineering",
                        desc: "Frontend, backend, and AI infra integrated end-to-end"
                    }, {
                        title: "Deployment Focused",
                        desc: "Scalable, stable and usable AI systems"
                    }].map(e => (0, t.jsxs)("div", {
                        className: "glass-card p-6 rounded-2xl transition-all hover:scale-[1.03]",
                        children: [(0, t.jsx)("p", {
                            className: "font-semibold mb-2 text-foreground",
                            children: e.title
                        }), (0, t.jsx)("p", {
                            className: "text-sm text-muted-foreground leading-relaxed",
                            children: e.desc
                        })]
                    }, e.title))
                }), (0, t.jsxs)("div", {
                    className: "pt-10",
                    children: [(0, t.jsx)("h3", {
                        className: "text-center text-sm uppercase tracking-widest text-muted-foreground mb-10",
                        children: "Core Stack"
                    }), (0, t.jsx)("div", {
                        className: "grid md:grid-cols-2 gap-8",
                        children: [{
                            category: "Generative AI",
                            items: ["LLMs", "RAG Systems", "Agentic Workflows", "Prompt Engineering", "Semantic Search"]
                        }, {
                            category: "Backend & Infrastructure",
                            items: ["Node.js", "Python", "Express", "MongoDB", "FastAPI", "REST APIs"]
                        }, {
                            category: "Frontend",
                            items: ["React.js", "Next.js", "Tailwind", "TypeScript", "UI/UX Systems"]
                        }, {
                            category: "AI Stack",
                            items: ["Gemini API", "LangChain", "Qdrant", "Vector Search", "Firebase"]
                        }].map(e => (0, t.jsxs)("div", {
                            className: "glass-card p-7 rounded-2xl transition-all hover:scale-[1.02]",
                            children: [(0, t.jsx)("h4", {
                                className: "text-lg font-semibold mb-5",
                                style: {
                                    background: `linear-gradient(90deg,
                    hsl(var(--luxury-purple-2)),
                    hsl(var(--luxury-purple-1)))`,
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent"
                                },
                                children: e.category
                            }), (0, t.jsx)("div", {
                                className: "flex flex-wrap gap-3",
                                children: e.items.map(e => (0, t.jsx)("span", {
                                    className: "px-3 py-1.5 rounded-full text-sm font-medium border border-border text-muted-foreground hover:border-purple-500/40 hover:text-foreground transition-all",
                                    children: e
                                }, e))
                            })]
                        }, e.category))
                    })]
                })]
            })
        })
    }
    e.s(["AboutSection", () => r])
}, 50682, e => {
    "use strict";
    let t = (0, e.i(75254).default)("github", [
        ["path", {
            d: "M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",
            key: "tonef"
        }],
        ["path", {
            d: "M9 18c-4.51 2-5-2-7-2",
            key: "9comsn"
        }]
    ]);
    e.s(["Github", () => t], 50682)
}, 66844, e => {
    "use strict";
    var t = e.i(43476);
    let r = (0, e.i(75254).default)("external-link", [
        ["path", {
            d: "M15 3h6v6",
            key: "1q9fwt"
        }],
        ["path", {
            d: "M10 14 21 3",
            key: "gplh6r"
        }],
        ["path", {
            d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
            key: "a6xqqp"
        }]
    ]);
    var a = e.i(50682);

    function s() {
        let e = e => {
            e.preventDefault();
            let t = document.getElementById("chat");
            t && t.scrollIntoView({
                behavior: "smooth",
                block: "start"
            })
        };
        return (0, t.jsx)("section", {
            id: "projects",
            className: "py-28 px-6 bg-background",
            children: (0, t.jsxs)("div", {
                className: "max-w-6xl mx-auto space-y-20",
                children: [(0, t.jsxs)("div", {
                    className: "text-center space-y-4",
                    children: [(0, t.jsx)("h2", {
                        className: "text-5xl md:text-6xl font-bold tracking-tight",
                        children: "Projects & Systems"
                    }), (0, t.jsx)("p", {
                        className: "text-muted-foreground max-w-2xl mx-auto",
                        children: "A selection of AI systems and full-stack products I’ve built and deployed."
                    }), (0, t.jsx)("div", {
                        className: "h-[2px] w-20 mx-auto rounded-full",
                        style: {
                            background: `linear-gradient(90deg,
              transparent,
              hsl(var(--luxury-purple-2)),
              transparent)`
                        }
                    })]
                }), (0, t.jsx)("div", {
                    className: "grid md:grid-cols-2 gap-8",
                    children: [{
                        title: "Voice Salon Booking AI Agent",
                        description: "Conversational voice AI agent capable of handling bookings, rescheduling, and service queries in real time. Built to simulate a human receptionist using speech-to-text, text-to-speech, and generative reasoning.",
                        impact: "Replaces manual booking calls with autonomous AI interaction",
                        tags: ["Voice AI", "Generative AI", "Real-time", "MERN", "Automation"],
                        links: {
                            demo: "https://github.com/Sassmirr",
                            github: "https://github.com/Sassmirr/salon-voice-ai-agent.git"
                        }
                    }, {
                        title: "Personal AI Portfolio (This Website)",
                        description: "A new-age AI portfolio featuring an embedded agentic assistant trained on my work, streaming responses, recruiter-aware intelligence, and backend contact pipeline.",
                        impact: "Transforms a traditional portfolio into an interactive AI experience",
                        tags: ["Next.js", "AI Agent", "Gemini", "Qdrant", "RAG", "Node"],
                        links: {
                            demo: "#",
                            github: "#"
                        }
                    }, {
                        title: "Agentic RAG Chatbot",
                        description: "Production-ready retrieval augmented generation system with document ingestion, semantic search, and context-aware reasoning. Supports multi-session memory and intelligent responses.",
                        impact: "Enables intelligent document querying and AI reasoning",
                        tags: ["RAG", "LangChain", "Gemini", "Qdrant", "React", "Node"],
                        links: {
                            demo: "#chat",
                            github: "https://github.com/Sassmirr/d-RAG.git",
                            isChatDemo: !0
                        }
                    }, {
                        title: "AI Fitness Trainer",
                        description: "Computer vision powered fitness assistant that tracks posture and movement while generating adaptive training suggestions using AI models.",
                        impact: "Brings real-time AI posture correction and fitness guidance",
                        tags: ["Computer Vision", "Python", "OpenCV", "TensorFlow", "AI"],
                        links: {
                            demo: "https://github.com/Sassmirr",
                            github: "https://github.com/Sassmirr"
                        }
                    }, {
                        title: "Steganography Encryption System",
                        description: "Advanced secure data hiding system allowing encrypted information embedding within images for confidential communication.",
                        impact: "Enhances data security through visual cryptography",
                        tags: ["Python", "Cryptography", "Security", "Image Processing"],
                        links: {
                            demo: "https://steganography-webapp-1.onrender.com/",
                            github: "https://github.com/Sassmirr"
                        }
                    }, {
                        title: "ANPR + Face Recognition",
                        description: "Computer vision surveillance system combining automatic number plate recognition and facial identification for real-time monitoring.",
                        impact: "Real-time identity and vehicle tracking system",
                        tags: ["YOLO", "OpenCV", "Python", "Computer Vision"],
                        links: {
                            demo: "https://github.com/Sassmirr",
                            github: "https://github.com/Sassmirr"
                        }
                    }, {
                        title: "Bus Booking Platform (Webflow + Backend)",
                        description: "Full-stack bus reservation platform with Webflow frontend and Node.js backend handling booking logic, scheduling, and APIs.",
                        impact: "Complete booking infrastructure with scalable backend",
                        tags: ["Node.js", "MongoDB", "Webflow", "REST API"],
                        links: {
                            demo: "https://bus-it-up.my.canva.site",
                            github: "https://github.com/Sassmirr/bus-booking-backend.git"
                        }
                    }].map(s => (0, t.jsxs)("article", {
                        className: "glass-card group p-8 rounded-2xl border border-border/60 transition-all duration-300 hover:scale-[1.02] hover:border-purple-500/40 flex flex-col",
                        children: [(0, t.jsx)("h3", {
                            className: "text-2xl font-semibold mb-3",
                            children: s.title
                        }), (0, t.jsx)("p", {
                            className: "text-muted-foreground leading-relaxed mb-4",
                            children: s.description
                        }), s.impact && (0, t.jsx)("p", {
                            className: "text-sm mb-5 font-medium",
                            style: {
                                color: "hsl(var(--luxury-purple-2))"
                            },
                            children: s.impact
                        }), (0, t.jsx)("div", {
                            className: "flex flex-wrap gap-2 mb-6",
                            children: s.tags.map(e => (0, t.jsx)("span", {
                                className: "px-3 py-1 rounded-full text-xs font-medium border border-border text-muted-foreground",
                                children: e
                            }, e))
                        }), (0, t.jsxs)("div", {
                            className: "flex gap-6 pt-4 border-t border-border mt-auto",
                            children: [s.links.isChatDemo ? (0, t.jsxs)("a", {
                                href: "#chat",
                                onClick: e,
                                className: "text-sm font-medium hover:opacity-80 transition flex items-center gap-2",
                                children: ["Live Demo ", (0, t.jsx)(r, {
                                    size: 15
                                })]
                            }) : (0, t.jsxs)("a", {
                                href: s.links.demo,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "text-sm font-medium hover:opacity-80 transition flex items-center gap-2",
                                children: ["Live Demo ", (0, t.jsx)(r, {
                                    size: 15
                                })]
                            }), (0, t.jsxs)("a", {
                                href: s.links.github,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "text-sm font-medium hover:opacity-80 transition flex items-center gap-2",
                                children: ["GitHub ", (0, t.jsx)(a.Github, {
                                    size: 15
                                })]
                            })]
                        })]
                    }, s.title))
                })]
            })
        })
    }
    e.s(["ProjectsSection", () => s], 66844)
}, 48058, e => {
    "use strict";
    var t = e.i(43476);
    e.i(47167);
    var r = e.i(71645);
    let a = (0, e.i(75254).default)("send", [
        ["path", {
            d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
            key: "1ffxy3"
        }],
        ["path", {
            d: "m21.854 2.147-10.94 10.939",
            key: "12cjpa"
        }]
    ]);

    function s(e) {
        return e.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        })
    }

    function i() {
        let [e, i] = (0, r.useState)([]), [n, l] = (0, r.useState)(""), [o, d] = (0, r.useState)(!1), c = (0, r.useRef)(null), u = (0, r.useRef)(!0);
        (0, r.useEffect)(() => {
            i([{
                id: "welcome",
                text: "Hi! I'm Samir's AI assistant. Ask me anything about his projects, skills, or experience.",
                sender: "ai",
                timestamp: s(new Date)
            }])
        }, []), (0, r.useEffect)(() => {
            let e;
            (e = c.current) && u.current && requestAnimationFrame(() => {
                e.scrollTop = e.scrollHeight
            })
        }, [e]);
        let m = async e => {
            if (e.preventDefault(), !n.trim()) return;
            let t = n.trim(),
                r = {
                    id: Date.now().toString(),
                    text: t,
                    sender: "user",
                    timestamp: s(new Date)
                };
            i(e => [...e, r]), l(""), d(!0);
            try {
                let e = await fetch("https://sam-portfolio-db4y.onrender.com/ask", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        question: t
                    })
                });
                if (!e.body) throw Error("No stream");
                let r = e.body.getReader(),
                    a = new TextDecoder("utf-8"),
                    n = (Date.now() + 1).toString(),
                    l = {
                        id: n,
                        text: "",
                        sender: "ai",
                        timestamp: s(new Date)
                    };
                i(e => [...e, l]);
                let o = "",
                    d = [],
                    c = !1,
                    u = async () => {
                        if (!c) {
                            for (c = !0; d.length > 0;) {
                                let e = d.shift();
                                e && (o += e, i(e => {
                                    let t = [...e],
                                        r = t.findIndex(e => e.id === n);
                                    return -1 !== r && (t[r].text = o), t
                                }), await new Promise(e => setTimeout(e, 8)))
                            }
                            c = !1
                        }
                    };
                for (;;) {
                    let {
                        done: e,
                        value: t
                    } = await r.read();
                    if (e) break;
                    let s = a.decode(t);
                    d.push(...s.split("")), u()
                }
            } catch (t) {
                console.error(t);
                let e = {
                    id: Date.now().toString(),
                    text: "⚠️ Unable to connect to AI server.",
                    sender: "ai",
                    timestamp: s(new Date)
                };
                i(t => [...t, e])
            }
            d(!1)
        };
        return (0, t.jsxs)("div", {
            className: "flex flex-col h-full bg-background rounded-xl border border-border overflow-hidden",
            children: [(0, t.jsxs)("div", {
                ref: c,
                onScroll: () => {
                    let e = c.current;
                    e && (u.current = e.scrollHeight - e.scrollTop - e.clientHeight < 100)
                },
                className: "flex-1 overflow-y-auto p-6 space-y-6",
                children: [e.map(e => (0, t.jsx)("div", {
                    className: `flex ${"user"===e.sender?"justify-end":"justify-start"}`,
                    children: (0, t.jsxs)("div", {
                        className: `
              max-w-xs lg:max-w-md px-4 py-3 rounded-2xl text-sm whitespace-pre-wrap leading-relaxed
              ${"user"===e.sender?"bg-gradient-to-br from-[hsl(var(--luxury-purple-1))] to-[hsl(var(--luxury-purple-3))] text-white shadow-lg":"bg-secondary border border-border text-foreground"}
              `,
                        children: [e.text, (0, t.jsx)("div", {
                            className: "text-[10px] opacity-60 mt-2",
                            children: e.timestamp
                        })]
                    })
                }, e.id)), o && (0, t.jsx)("div", {
                    className: "flex justify-start",
                    children: (0, t.jsx)("div", {
                        className: "bg-secondary border border-border px-4 py-3 rounded-2xl",
                        children: (0, t.jsxs)("div", {
                            className: "flex gap-2",
                            children: [(0, t.jsx)("div", {
                                className: "w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                            }), (0, t.jsx)("div", {
                                className: "w-2 h-2 bg-muted-foreground rounded-full animate-bounce delay-100"
                            }), (0, t.jsx)("div", {
                                className: "w-2 h-2 bg-muted-foreground rounded-full animate-bounce delay-200"
                            })]
                        })
                    })
                })]
            }), (0, t.jsx)("form", {
                onSubmit: m,
                className: "border-t border-border p-4 bg-background",
                children: (0, t.jsxs)("div", {
                    className: "flex gap-3",
                    children: [(0, t.jsx)("input", {
                        type: "text",
                        value: n,
                        onChange: e => l(e.target.value),
                        onKeyDown: e => {
                            "Enter" !== e.key || e.shiftKey || (e.preventDefault(), m(e))
                        },
                        placeholder: "Ask me anything about Samir...",
                        className: "flex-1 px-4 py-3 rounded-xl bg-secondary border border-border focus:outline-none focus:ring-2 focus:ring-accent/50",
                        disabled: o
                    }), (0, t.jsx)("button", {
                        type: "submit",
                        disabled: o || !n.trim(),
                        className: "neon-btn px-4 flex items-center justify-center",
                        children: (0, t.jsx)(a, {
                            size: 18
                        })
                    })]
                })
            })]
        })
    }

    function n() {
        return (0, t.jsxs)("section", {
            id: "chat",
            className: "py-32 px-6 bg-background relative overflow-hidden",
            children: [(0, t.jsx)("div", {
                className: "absolute inset-0 opacity-[0.15] pointer-events-none",
                style: {
                    background: `radial-gradient(circle at 50% 20%,
            hsla(var(--luxury-purple-1),0.25),
            transparent 60%)`
                }
            }), (0, t.jsxs)("div", {
                className: "max-w-5xl mx-auto relative z-10",
                children: [(0, t.jsxs)("div", {
                    className: "text-center space-y-6 mb-16",
                    children: [(0, t.jsx)("div", {
                        className: "flex justify-center",
                        children: (0, t.jsx)("div", {
                            className: "px-4 py-1.5 rounded-full text-xs tracking-widest uppercase font-medium",
                            style: {
                                border: "1px solid rgba(124,58,237,0.35)",
                                background: "rgba(124,58,237,0.08)",
                                backdropFilter: "blur(8px)"
                            },
                            children: "Interactive AI Assistant"
                        })
                    }), (0, t.jsx)("h2", {
                        className: "text-5xl md:text-6xl font-bold tracking-tight",
                        children: "Talk With My AI"
                    }), (0, t.jsx)("p", {
                        className: "text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed",
                        children: "This isn’t a demo chatbot. It’s an agent trained on my projects, experience, and technical work. Ask anything — like you would ask me directly."
                    }), (0, t.jsx)("div", {
                        className: "h-[2px] w-24 mx-auto rounded-full",
                        style: {
                            background: `linear-gradient(90deg,
                transparent,
                hsl(var(--luxury-purple-2)),
                transparent)`
                        }
                    })]
                }), (0, t.jsxs)("div", {
                    className: "relative",
                    children: [(0, t.jsx)("div", {
                        className: "absolute -inset-6 blur-2xl opacity-40",
                        style: {
                            background: `radial-gradient(circle,
                hsla(var(--luxury-purple-2),0.25),
                transparent 70%)`
                        }
                    }), (0, t.jsxs)("div", {
                        className: "relative h-[420px] md:h-[620px] rounded-2xl overflow-hidden border border-border/60 glass-card",
                        children: [(0, t.jsxs)("div", {
                            className: "flex items-center gap-2 px-4 py-3 border-b border-border bg-background/60 backdrop-blur-md",
                            children: [(0, t.jsx)("div", {
                                className: "w-2.5 h-2.5 rounded-full bg-red-500/70"
                            }), (0, t.jsx)("div", {
                                className: "w-2.5 h-2.5 rounded-full bg-yellow-500/70"
                            }), (0, t.jsx)("div", {
                                className: "w-2.5 h-2.5 rounded-full bg-green-500/70"
                            }), (0, t.jsx)("div", {
                                className: "ml-3 text-xs text-muted-foreground",
                                children: "samir-ai-assistant"
                            })]
                        }), (0, t.jsx)("div", {
                            className: "h-[calc(100%-48px)]",
                            children: (0, t.jsx)(i, {})
                        })]
                    }), (0, t.jsx)("div", {
                        className: "text-center mt-6",
                        children: (0, t.jsx)("p", {
                            className: "text-xs text-muted-foreground",
                            children: "Powered by custom RAG pipeline • Gemini • Vector search"
                        })
                    })]
                })]
            })]
        })
    }
    e.s(["AIChatSection", () => n], 48058)
}, 88143, (e, t, r) => {
    "use strict";

    function a({
        widthInt: e,
        heightInt: t,
        blurWidth: r,
        blurHeight: a,
        blurDataURL: s,
        objectFit: i
    }) {
        let n = r ? 40 * r : e,
            l = a ? 40 * a : t,
            o = n && l ? `viewBox='0 0 ${n} ${l}'` : "";
        return `%3Csvg xmlns='http://www.w3.org/2000/svg' ${o}%3E%3Cfilter id='b' color-interpolation-filters='sRGB'%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3CfeColorMatrix values='1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 100 -1' result='s'/%3E%3CfeFlood x='0' y='0' width='100%25' height='100%25'/%3E%3CfeComposite operator='out' in='s'/%3E%3CfeComposite in2='SourceGraphic'/%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3C/filter%3E%3Cimage width='100%25' height='100%25' x='0' y='0' preserveAspectRatio='${o?"none":"contain"===i?"xMidYMid":"cover"===i?"xMidYMid slice":"none"}' style='filter: url(%23b);' href='${s}'/%3E%3C/svg%3E`
    }
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "getImageBlurSvg", {
        enumerable: !0,
        get: function() {
            return a
        }
    })
}, 87690, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var a = {
        VALID_LOADERS: function() {
            return i
        },
        imageConfigDefault: function() {
            return n
        }
    };
    for (var s in a) Object.defineProperty(r, s, {
        enumerable: !0,
        get: a[s]
    });
    let i = ["default", "imgix", "cloudinary", "akamai", "custom"],
        n = {
            deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
            imageSizes: [32, 48, 64, 96, 128, 256, 384],
            path: "/_next/image",
            loader: "default",
            loaderFile: "",
            domains: [],
            disableStaticImages: !1,
            minimumCacheTTL: 14400,
            formats: ["image/webp"],
            maximumRedirects: 3,
            maximumResponseBody: 5e7,
            dangerouslyAllowLocalIP: !1,
            dangerouslyAllowSVG: !1,
            contentSecurityPolicy: "script-src 'none'; frame-src 'none'; sandbox;",
            contentDispositionType: "attachment",
            localPatterns: void 0,
            remotePatterns: [],
            qualities: [75],
            unoptimized: !1
        }
}, 8927, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "getImgProps", {
        enumerable: !0,
        get: function() {
            return d
        }
    }), e.r(33525);
    let a = e.r(43369),
        s = e.r(88143),
        i = e.r(87690),
        n = ["-moz-initial", "fill", "none", "scale-down", void 0];

    function l(e) {
        return void 0 !== e.default
    }

    function o(e) {
        return void 0 === e ? e : "number" == typeof e ? Number.isFinite(e) ? e : NaN : "string" == typeof e && /^[0-9]+$/.test(e) ? parseInt(e, 10) : NaN
    }

    function d({
        src: e,
        sizes: t,
        unoptimized: r = !1,
        priority: d = !1,
        preload: c = !1,
        loading: u,
        className: m,
        quality: p,
        width: g,
        height: x,
        fill: h = !1,
        style: f,
        overrideSrc: b,
        onLoad: y,
        onLoadingComplete: v,
        placeholder: j = "empty",
        blurDataURL: w,
        fetchPriority: N,
        decoding: k = "async",
        layout: S,
        objectFit: C,
        objectPosition: A,
        lazyBoundary: _,
        lazyRoot: I,
        ...P
    }, E) {
        var R;
        let O, M, z, {
                imgConf: T,
                showAltText: D,
                blurComplete: G,
                defaultLoader: F
            } = E,
            B = T || i.imageConfigDefault;
        if ("allSizes" in B) O = B;
        else {
            let e = [...B.deviceSizes, ...B.imageSizes].sort((e, t) => e - t),
                t = B.deviceSizes.sort((e, t) => e - t),
                r = B.qualities ? .sort((e, t) => e - t);
            O = { ...B,
                allSizes: e,
                deviceSizes: t,
                qualities: r
            }
        }
        if (void 0 === F) throw Object.defineProperty(Error("images.loaderFile detected but the file is missing default export.\nRead more: https://nextjs.org/docs/messages/invalid-images-config"), "__NEXT_ERROR_CODE", {
            value: "E163",
            enumerable: !1,
            configurable: !0
        });
        let L = P.loader || F;
        delete P.loader, delete P.srcSet;
        let $ = "__next_img_default" in L;
        if ($) {
            if ("custom" === O.loader) throw Object.defineProperty(Error(`Image with src "${e}" is missing "loader" prop.
Read more: https://nextjs.org/docs/messages/next-image-missing-loader`), "__NEXT_ERROR_CODE", {
                value: "E252",
                enumerable: !1,
                configurable: !0
            })
        } else {
            let e = L;
            L = t => {
                let {
                    config: r,
                    ...a
                } = t;
                return e(a)
            }
        }
        if (S) {
            "fill" === S && (h = !0);
            let e = {
                intrinsic: {
                    maxWidth: "100%",
                    height: "auto"
                },
                responsive: {
                    width: "100%",
                    height: "auto"
                }
            }[S];
            e && (f = { ...f,
                ...e
            });
            let r = {
                responsive: "100vw",
                fill: "100vw"
            }[S];
            r && !t && (t = r)
        }
        let q = "",
            W = o(g),
            V = o(x);
        if ((R = e) && "object" == typeof R && (l(R) || void 0 !== R.src)) {
            let t = l(e) ? e.default : e;
            if (!t.src) throw Object.defineProperty(Error(`An object should only be passed to the image component src parameter if it comes from a static image import. It must include src. Received ${JSON.stringify(t)}`), "__NEXT_ERROR_CODE", {
                value: "E460",
                enumerable: !1,
                configurable: !0
            });
            if (!t.height || !t.width) throw Object.defineProperty(Error(`An object should only be passed to the image component src parameter if it comes from a static image import. It must include height and width. Received ${JSON.stringify(t)}`), "__NEXT_ERROR_CODE", {
                value: "E48",
                enumerable: !1,
                configurable: !0
            });
            if (M = t.blurWidth, z = t.blurHeight, w = w || t.blurDataURL, q = t.src, !h)
                if (W || V) {
                    if (W && !V) {
                        let e = W / t.width;
                        V = Math.round(t.height * e)
                    } else if (!W && V) {
                        let e = V / t.height;
                        W = Math.round(t.width * e)
                    }
                } else W = t.width, V = t.height
        }
        let U = !d && !c && ("lazy" === u || void 0 === u);
        (!(e = "string" == typeof e ? e : q) || e.startsWith("data:") || e.startsWith("blob:")) && (r = !0, U = !1), O.unoptimized && (r = !0), $ && !O.dangerouslyAllowSVG && e.split("?", 1)[0].endsWith(".svg") && (r = !0);
        let H = o(p),
            X = Object.assign(h ? {
                position: "absolute",
                height: "100%",
                width: "100%",
                left: 0,
                top: 0,
                right: 0,
                bottom: 0,
                objectFit: C,
                objectPosition: A
            } : {}, D ? {} : {
                color: "transparent"
            }, f),
            Y = G || "empty" === j ? null : "blur" === j ? `url("data:image/svg+xml;charset=utf-8,${(0,s.getImageBlurSvg)({widthInt:W,heightInt:V,blurWidth:M,blurHeight:z,blurDataURL:w||"",objectFit:X.objectFit})}")` : `url("${j}")`,
            Q = n.includes(X.objectFit) ? "fill" === X.objectFit ? "100% 100%" : "cover" : X.objectFit,
            J = Y ? {
                backgroundSize: Q,
                backgroundPosition: X.objectPosition || "50% 50%",
                backgroundRepeat: "no-repeat",
                backgroundImage: Y
            } : {},
            K = function({
                config: e,
                src: t,
                unoptimized: r,
                width: s,
                quality: i,
                sizes: n,
                loader: l
            }) {
                if (r) {
                    let e = (0, a.getDeploymentId)();
                    if (t.startsWith("/") && !t.startsWith("//") && e) {
                        let r = t.includes("?") ? "&" : "?";
                        t = `${t}${r}dpl=${e}`
                    }
                    return {
                        src: t,
                        srcSet: void 0,
                        sizes: void 0
                    }
                }
                let {
                    widths: o,
                    kind: d
                } = function({
                    deviceSizes: e,
                    allSizes: t
                }, r, a) {
                    if (a) {
                        let r = /(^|\s)(1?\d?\d)vw/g,
                            s = [];
                        for (let e; e = r.exec(a);) s.push(parseInt(e[2]));
                        if (s.length) {
                            let r = .01 * Math.min(...s);
                            return {
                                widths: t.filter(t => t >= e[0] * r),
                                kind: "w"
                            }
                        }
                        return {
                            widths: t,
                            kind: "w"
                        }
                    }
                    return "number" != typeof r ? {
                        widths: e,
                        kind: "w"
                    } : {
                        widths: [...new Set([r, 2 * r].map(e => t.find(t => t >= e) || t[t.length - 1]))],
                        kind: "x"
                    }
                }(e, s, n), c = o.length - 1;
                return {
                    sizes: n || "w" !== d ? n : "100vw",
                    srcSet: o.map((r, a) => `${l({config:e,src:t,quality:i,width:r})} ${"w"===d?r:a+1}${d}`).join(", "),
                    src: l({
                        config: e,
                        src: t,
                        quality: i,
                        width: o[c]
                    })
                }
            }({
                config: O,
                src: e,
                unoptimized: r,
                width: W,
                quality: H,
                sizes: t,
                loader: L
            }),
            Z = U ? "lazy" : u;
        return {
            props: { ...P,
                loading: Z,
                fetchPriority: N,
                width: W,
                height: V,
                decoding: k,
                className: m,
                style: { ...X,
                    ...J
                },
                sizes: K.sizes,
                srcSet: K.srcSet,
                src: b || K.src
            },
            meta: {
                unoptimized: r,
                preload: c || d,
                placeholder: j,
                fill: h
            }
        }
    }
}, 98879, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "default", {
        enumerable: !0,
        get: function() {
            return l
        }
    });
    let a = e.r(71645),
        s = "u" < typeof window,
        i = s ? () => {} : a.useLayoutEffect,
        n = s ? () => {} : a.useEffect;

    function l(e) {
        let {
            headManager: t,
            reduceComponentsToState: r
        } = e;

        function l() {
            if (t && t.mountedInstances) {
                let e = a.Children.toArray(Array.from(t.mountedInstances).filter(Boolean));
                t.updateHead(r(e))
            }
        }
        return s && (t ? .mountedInstances ? .add(e.children), l()), i(() => (t ? .mountedInstances ? .add(e.children), () => {
            t ? .mountedInstances ? .delete(e.children)
        })), i(() => (t && (t._pendingUpdate = l), () => {
            t && (t._pendingUpdate = l)
        })), n(() => (t && t._pendingUpdate && (t._pendingUpdate(), t._pendingUpdate = null), () => {
            t && t._pendingUpdate && (t._pendingUpdate(), t._pendingUpdate = null)
        })), null
    }
}, 25633, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var a = {
        default: function() {
            return x
        },
        defaultHead: function() {
            return u
        }
    };
    for (var s in a) Object.defineProperty(r, s, {
        enumerable: !0,
        get: a[s]
    });
    let i = e.r(55682),
        n = e.r(90809),
        l = e.r(43476),
        o = n._(e.r(71645)),
        d = i._(e.r(98879)),
        c = e.r(42732);

    function u() {
        return [(0, l.jsx)("meta", {
            charSet: "utf-8"
        }, "charset"), (0, l.jsx)("meta", {
            name: "viewport",
            content: "width=device-width"
        }, "viewport")]
    }

    function m(e, t) {
        return "string" == typeof t || "number" == typeof t ? e : t.type === o.default.Fragment ? e.concat(o.default.Children.toArray(t.props.children).reduce((e, t) => "string" == typeof t || "number" == typeof t ? e : e.concat(t), [])) : e.concat(t)
    }
    e.r(33525);
    let p = ["name", "httpEquiv", "charSet", "itemProp"];

    function g(e) {
        let t, r, a, s;
        return e.reduce(m, []).reverse().concat(u().reverse()).filter((t = new Set, r = new Set, a = new Set, s = {}, e => {
            let i = !0,
                n = !1;
            if (e.key && "number" != typeof e.key && e.key.indexOf("$") > 0) {
                n = !0;
                let r = e.key.slice(e.key.indexOf("$") + 1);
                t.has(r) ? i = !1 : t.add(r)
            }
            switch (e.type) {
                case "title":
                case "base":
                    r.has(e.type) ? i = !1 : r.add(e.type);
                    break;
                case "meta":
                    for (let t = 0, r = p.length; t < r; t++) {
                        let r = p[t];
                        if (e.props.hasOwnProperty(r))
                            if ("charSet" === r) a.has(r) ? i = !1 : a.add(r);
                            else {
                                let t = e.props[r],
                                    a = s[r] || new Set;
                                ("name" !== r || !n) && a.has(t) ? i = !1 : (a.add(t), s[r] = a)
                            }
                    }
            }
            return i
        })).reverse().map((e, t) => {
            let r = e.key || t;
            return o.default.cloneElement(e, {
                key: r
            })
        })
    }
    let x = function({
        children: e
    }) {
        let t = (0, o.useContext)(c.HeadManagerContext);
        return (0, l.jsx)(d.default, {
            reduceComponentsToState: g,
            headManager: t,
            children: e
        })
    };
    ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
        value: !0
    }), Object.assign(r.default, r), t.exports = r.default)
}, 18556, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "ImageConfigContext", {
        enumerable: !0,
        get: function() {
            return i
        }
    });
    let a = e.r(55682)._(e.r(71645)),
        s = e.r(87690),
        i = a.default.createContext(s.imageConfigDefault)
}, 65856, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "RouterContext", {
        enumerable: !0,
        get: function() {
            return a
        }
    });
    let a = e.r(55682)._(e.r(71645)).default.createContext(null)
}, 70965, (e, t, r) => {
    "use strict";

    function a(e, t) {
        let r = e || 75;
        return t ? .qualities ? .length ? t.qualities.reduce((e, t) => Math.abs(t - r) < Math.abs(e - r) ? t : e, 0) : r
    }
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "findClosestQuality", {
        enumerable: !0,
        get: function() {
            return a
        }
    })
}, 1948, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "default", {
        enumerable: !0,
        get: function() {
            return n
        }
    });
    let a = e.r(70965),
        s = e.r(43369);

    function i({
        config: e,
        src: t,
        width: r,
        quality: i
    }) {
        if (t.startsWith("/") && t.includes("?") && e.localPatterns ? .length === 1 && "**" === e.localPatterns[0].pathname && "" === e.localPatterns[0].search) throw Object.defineProperty(Error(`Image with src "${t}" is using a query string which is not configured in images.localPatterns.
Read more: https://nextjs.org/docs/messages/next-image-unconfigured-localpatterns`), "__NEXT_ERROR_CODE", {
            value: "E871",
            enumerable: !1,
            configurable: !0
        });
        let n = (0, a.findClosestQuality)(i, e),
            l = (0, s.getDeploymentId)();
        return `${e.path}?url=${encodeURIComponent(t)}&w=${r}&q=${n}${t.startsWith("/")&&l?`&dpl=${l}`:""}`
    }
    i.__next_img_default = !0;
    let n = i
}, 18581, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "useMergedRef", {
        enumerable: !0,
        get: function() {
            return s
        }
    });
    let a = e.r(71645);

    function s(e, t) {
        let r = (0, a.useRef)(null),
            s = (0, a.useRef)(null);
        return (0, a.useCallback)(a => {
            if (null === a) {
                let e = r.current;
                e && (r.current = null, e());
                let t = s.current;
                t && (s.current = null, t())
            } else e && (r.current = i(e, a)), t && (s.current = i(t, a))
        }, [e, t])
    }

    function i(e, t) {
        if ("function" != typeof e) return e.current = t, () => {
            e.current = null
        }; {
            let r = e(t);
            return "function" == typeof r ? r : () => e(null)
        }
    }("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
        value: !0
    }), Object.assign(r.default, r), t.exports = r.default)
}, 5500, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "Image", {
        enumerable: !0,
        get: function() {
            return v
        }
    });
    let a = e.r(55682),
        s = e.r(90809),
        i = e.r(43476),
        n = s._(e.r(71645)),
        l = a._(e.r(74080)),
        o = a._(e.r(25633)),
        d = e.r(8927),
        c = e.r(87690),
        u = e.r(18556);
    e.r(33525);
    let m = e.r(65856),
        p = a._(e.r(1948)),
        g = e.r(18581),
        x = {
            deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
            imageSizes: [32, 48, 64, 96, 128, 256, 384],
            qualities: [75],
            path: "/_next/image",
            loader: "default",
            dangerouslyAllowSVG: !1,
            unoptimized: !1
        };

    function h(e, t, r, a, s, i, n) {
        let l = e ? .src;
        e && e["data-loaded-src"] !== l && (e["data-loaded-src"] = l, ("decode" in e ? e.decode() : Promise.resolve()).catch(() => {}).then(() => {
            if (e.parentElement && e.isConnected) {
                if ("empty" !== t && s(!0), r ? .current) {
                    let t = new Event("load");
                    Object.defineProperty(t, "target", {
                        writable: !1,
                        value: e
                    });
                    let a = !1,
                        s = !1;
                    r.current({ ...t,
                        nativeEvent: t,
                        currentTarget: e,
                        target: e,
                        isDefaultPrevented: () => a,
                        isPropagationStopped: () => s,
                        persist: () => {},
                        preventDefault: () => {
                            a = !0, t.preventDefault()
                        },
                        stopPropagation: () => {
                            s = !0, t.stopPropagation()
                        }
                    })
                }
                a ? .current && a.current(e)
            }
        }))
    }

    function f(e) {
        return n.use ? {
            fetchPriority: e
        } : {
            fetchpriority: e
        }
    }
    "u" < typeof window && (globalThis.__NEXT_IMAGE_IMPORTED = !0);
    let b = (0, n.forwardRef)(({
        src: e,
        srcSet: t,
        sizes: r,
        height: a,
        width: s,
        decoding: l,
        className: o,
        style: d,
        fetchPriority: c,
        placeholder: u,
        loading: m,
        unoptimized: p,
        fill: x,
        onLoadRef: b,
        onLoadingCompleteRef: y,
        setBlurComplete: v,
        setShowAltText: j,
        sizesInput: w,
        onLoad: N,
        onError: k,
        ...S
    }, C) => {
        let A = (0, n.useCallback)(e => {
                e && (k && (e.src = e.src), e.complete && h(e, u, b, y, v, p, w))
            }, [e, u, b, y, v, k, p, w]),
            _ = (0, g.useMergedRef)(C, A);
        return (0, i.jsx)("img", { ...S,
            ...f(c),
            loading: m,
            width: s,
            height: a,
            decoding: l,
            "data-nimg": x ? "fill" : "1",
            className: o,
            style: d,
            sizes: r,
            srcSet: t,
            src: e,
            ref: _,
            onLoad: e => {
                h(e.currentTarget, u, b, y, v, p, w)
            },
            onError: e => {
                j(!0), "empty" !== u && v(!0), k && k(e)
            }
        })
    });

    function y({
        isAppRouter: e,
        imgAttributes: t
    }) {
        let r = {
            as: "image",
            imageSrcSet: t.srcSet,
            imageSizes: t.sizes,
            crossOrigin: t.crossOrigin,
            referrerPolicy: t.referrerPolicy,
            ...f(t.fetchPriority)
        };
        return e && l.default.preload ? (l.default.preload(t.src, r), null) : (0, i.jsx)(o.default, {
            children: (0, i.jsx)("link", {
                rel: "preload",
                href: t.srcSet ? void 0 : t.src,
                ...r
            }, "__nimg-" + t.src + t.srcSet + t.sizes)
        })
    }
    let v = (0, n.forwardRef)((e, t) => {
        let r = (0, n.useContext)(m.RouterContext),
            a = (0, n.useContext)(u.ImageConfigContext),
            s = (0, n.useMemo)(() => {
                let e = x || a || c.imageConfigDefault,
                    t = [...e.deviceSizes, ...e.imageSizes].sort((e, t) => e - t),
                    r = e.deviceSizes.sort((e, t) => e - t),
                    s = e.qualities ? .sort((e, t) => e - t);
                return { ...e,
                    allSizes: t,
                    deviceSizes: r,
                    qualities: s,
                    localPatterns: "u" < typeof window ? a ? .localPatterns : e.localPatterns
                }
            }, [a]),
            {
                onLoad: l,
                onLoadingComplete: o
            } = e,
            g = (0, n.useRef)(l);
        (0, n.useEffect)(() => {
            g.current = l
        }, [l]);
        let h = (0, n.useRef)(o);
        (0, n.useEffect)(() => {
            h.current = o
        }, [o]);
        let [f, v] = (0, n.useState)(!1), [j, w] = (0, n.useState)(!1), {
            props: N,
            meta: k
        } = (0, d.getImgProps)(e, {
            defaultLoader: p.default,
            imgConf: s,
            blurComplete: f,
            showAltText: j
        });
        return (0, i.jsxs)(i.Fragment, {
            children: [(0, i.jsx)(b, { ...N,
                unoptimized: k.unoptimized,
                placeholder: k.placeholder,
                fill: k.fill,
                onLoadRef: g,
                onLoadingCompleteRef: h,
                setBlurComplete: v,
                setShowAltText: w,
                sizesInput: e.sizes,
                ref: t
            }), k.preload ? (0, i.jsx)(y, {
                isAppRouter: !r,
                imgAttributes: N
            }) : null]
        })
    });
    ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
        value: !0
    }), Object.assign(r.default, r), t.exports = r.default)
}, 94909, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var a = {
        default: function() {
            return c
        },
        getImageProps: function() {
            return d
        }
    };
    for (var s in a) Object.defineProperty(r, s, {
        enumerable: !0,
        get: a[s]
    });
    let i = e.r(55682),
        n = e.r(8927),
        l = e.r(5500),
        o = i._(e.r(1948));

    function d(e) {
        let {
            props: t
        } = (0, n.getImgProps)(e, {
            defaultLoader: o.default,
            imgConf: {
                deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
                imageSizes: [32, 48, 64, 96, 128, 256, 384],
                qualities: [75],
                path: "/_next/image",
                loader: "default",
                dangerouslyAllowSVG: !1,
                unoptimized: !1
            }
        });
        for (let [e, r] of Object.entries(t)) void 0 === r && delete t[e];
        return {
            props: t
        }
    }
    let c = l.Image
}, 57688, (e, t, r) => {
    t.exports = e.r(94909)
}, 94745, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(71645),
        a = e.i(57688),
        s = e.i(37727),
        i = e.i(75254);
    let n = (0, i.default)("chevron-left", [
            ["path", {
                d: "m15 18-6-6 6-6",
                key: "1wnfg3"
            }]
        ]),
        l = (0, i.default)("chevron-right", [
            ["path", {
                d: "m9 18 6-6-6-6",
                key: "mthhwq"
            }]
        ]);

    function o() {
        let [e, i] = (0, r.useState)(null), o = [{
            src: "/images/IMG_5344.jpg",
            alt: "Professional portrait",
            title: "Professional Shoot"
        }, {
            src: "/images/aesthetic.jpeg",
            alt: "Travel look",
            title: "Travel"
        }, {
            src: "/images/headshot.jpeg",
            alt: "Fashion",
            title: "Fashion"
        }, {
            src: "/images/gym.jpeg",
            alt: "Fitness",
            title: "Fitness"
        }];
        return (0, t.jsx)("section", {
            id: "gallery",
            className: "py-24 px-6 bg-background",
            children: (0, t.jsxs)("div", {
                className: "max-w-6xl mx-auto space-y-20",
                children: [(0, t.jsxs)("div", {
                    className: "text-center space-y-6",
                    children: [(0, t.jsx)("h2", {
                        className: "text-5xl md:text-6xl font-bold tracking-tight",
                        children: "Beyond Engineering"
                    }), (0, t.jsx)("p", {
                        className: "text-lg text-muted-foreground max-w-xl mx-auto",
                        children: "A glimpse beyond code — personality, discipline, and lifestyle."
                    }), (0, t.jsx)("div", {
                        className: "w-20 h-[2px] mx-auto rounded-full bg-gradient-to-r from-transparent via-[hsl(var(--luxury-purple-2))] to-transparent"
                    })]
                }), (0, t.jsx)("div", {
                    className: "grid md:grid-cols-2 gap-10",
                    children: o.map((e, r) => (0, t.jsxs)("div", {
                        onClick: () => i(r),
                        className: "group relative h-80 md:h-[440px] rounded-3xl overflow-hidden cursor-pointer glass-card border border-white/10",
                        children: [(0, t.jsx)(a.default, {
                            src: e.src,
                            alt: e.alt,
                            fill: !0,
                            className: "object-cover transition-all duration-700 group-hover:scale-110"
                        }), (0, t.jsx)("div", {
                            className: "absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-70 group-hover:opacity-90 transition"
                        }), (0, t.jsx)("div", {
                            className: "absolute bottom-0 left-0 right-0 p-6",
                            children: (0, t.jsx)("p", {
                                className: "text-white text-sm tracking-widest uppercase opacity-90",
                                children: e.title
                            })
                        })]
                    }, r))
                }), null !== e && (0, t.jsx)("div", {
                    className: "fixed inset-0 bg-black/95 backdrop-blur-xl z-50 flex items-center justify-center p-6 fade-in",
                    onClick: () => i(null),
                    children: (0, t.jsxs)("div", {
                        className: "relative w-full max-w-6xl h-[75vh] rounded-2xl overflow-hidden",
                        onClick: e => e.stopPropagation(),
                        children: [(0, t.jsx)(a.default, {
                            src: o[e].src,
                            alt: o[e].alt,
                            fill: !0,
                            className: "object-contain"
                        }), (0, t.jsx)("button", {
                            onClick: () => i(null),
                            className: "absolute top-6 right-6 neon-btn p-3 rounded-full",
                            children: (0, t.jsx)(s.X, {
                                size: 18
                            })
                        }), (0, t.jsx)("button", {
                            onClick: () => {
                                null !== e && i(0 === e ? o.length - 1 : e - 1)
                            },
                            className: "absolute left-6 top-1/2 -translate-y-1/2 neon-btn p-3 rounded-full",
                            children: (0, t.jsx)(n, {
                                size: 22
                            })
                        }), (0, t.jsx)("button", {
                            onClick: () => {
                                null !== e && i(e === o.length - 1 ? 0 : e + 1)
                            },
                            className: "absolute right-6 top-1/2 -translate-y-1/2 neon-btn p-3 rounded-full",
                            children: (0, t.jsx)(l, {
                                size: 22
                            })
                        }), (0, t.jsx)("div", {
                            className: "absolute bottom-6 left-0 right-0 text-center",
                            children: (0, t.jsx)("p", {
                                className: "text-white/80 text-sm tracking-widest uppercase",
                                children: o[e].title
                            })
                        })]
                    })
                })]
            })
        })
    }
    e.s(["GallerySection", () => o], 94745)
}, 57841, e => {
    "use strict";
    e.i(47167);
    var t = e.i(43476),
        r = e.i(71645),
        a = e.i(75254);
    let s = (0, a.default)("mail", [
            ["path", {
                d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",
                key: "132q7q"
            }],
            ["rect", {
                x: "2",
                y: "4",
                width: "20",
                height: "16",
                rx: "2",
                key: "izxlao"
            }]
        ]),
        i = (0, a.default)("linkedin", [
            ["path", {
                d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",
                key: "c2jq9f"
            }],
            ["rect", {
                width: "4",
                height: "12",
                x: "2",
                y: "9",
                key: "mk3on5"
            }],
            ["circle", {
                cx: "4",
                cy: "4",
                r: "2",
                key: "bt5ra8"
            }]
        ]);
    var n = e.i(50682);
    let l = (0, a.default)("instagram", [
        ["rect", {
            width: "20",
            height: "20",
            x: "2",
            y: "2",
            rx: "5",
            ry: "5",
            key: "2e1cvw"
        }],
        ["path", {
            d: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z",
            key: "9exkf1"
        }],
        ["line", {
            x1: "17.5",
            x2: "17.51",
            y1: "6.5",
            y2: "6.5",
            key: "r4j83e"
        }]
    ]);

    function o() {
        let [e, a] = (0, r.useState)({
            name: "",
            email: "",
            subject: "",
            message: ""
        }), [o, d] = (0, r.useState)(!1), [c, u] = (0, r.useState)(!1), [m, p] = (0, r.useState)(""), g = e => {
            let {
                name: t,
                value: r
            } = e.target;
            a(e => ({ ...e,
                [t]: r
            }))
        }, x = async t => {
            t.preventDefault(), d(!0), p(""), u(!1);
            try {
                let t = await fetch("https://sam-portfolio-db4y.onrender.com/api/contact", {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify(e)
                    }),
                    r = await t.json();
                if (!t.ok) throw Error(r.error || "Failed to send");
                u(!0), a({
                    name: "",
                    email: "",
                    subject: "",
                    message: ""
                })
            } catch (e) {
                p(e.message || "Something went wrong")
            } finally {
                d(!1)
            }
        };
        return (0, t.jsx)("section", {
            id: "contact",
            className: "py-28 px-6 bg-secondary",
            children: (0, t.jsxs)("div", {
                className: "max-w-5xl mx-auto space-y-20",
                children: [(0, t.jsxs)("div", {
                    className: "text-center space-y-6",
                    children: [(0, t.jsx)("h2", {
                        className: "text-5xl md:text-6xl font-bold tracking-tight",
                        children: "Let’s Build Something Serious"
                    }), (0, t.jsxs)("p", {
                        className: "text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed",
                        children: ["Open to AI engineering roles, freelance AI systems, and ambitious collaborations.", (0, t.jsx)("br", {}), "If you're building something meaningful — I'm in."]
                    }), (0, t.jsx)("div", {
                        className: "w-20 h-[2px] mx-auto rounded-full bg-gradient-to-r from-transparent via-[hsl(var(--luxury-purple-2))] to-transparent"
                    })]
                }), (0, t.jsxs)("div", {
                    className: "grid md:grid-cols-4 gap-6",
                    children: [(0, t.jsxs)("a", {
                        href: "mailto:sgajjar3216@gmail.com",
                        className: "glass-card group p-6 rounded-2xl border border-white/10 hover:border-[hsl(var(--luxury-purple-2))]/60 transition-all text-center",
                        children: [(0, t.jsx)(s, {
                            size: 28,
                            className: "mx-auto mb-4 text-muted-foreground group-hover:text-[hsl(var(--luxury-purple-2))] transition-colors duration-300"
                        }), (0, t.jsx)("h3", {
                            className: "font-semibold mb-1",
                            children: "Email"
                        }), (0, t.jsx)("p", {
                            className: "text-xs text-muted-foreground",
                            children: "sgajjar3216@gmail.com"
                        })]
                    }), (0, t.jsxs)("a", {
                        href: "https://www.linkedin.com/in/samir-gajjar-bb8625290",
                        target: "_blank",
                        className: "glass-card group p-6 rounded-2xl border border-white/10 hover:border-[#0A66C2]/70 transition-all text-center",
                        children: [(0, t.jsx)(i, {
                            size: 28,
                            className: "mx-auto mb-4 text-muted-foreground group-hover:text-[#0A66C2] transition-colors duration-300"
                        }), (0, t.jsx)("h3", {
                            className: "font-semibold mb-1 group-hover:text-[#0A66C2] transition-colors",
                            children: "LinkedIn"
                        }), (0, t.jsx)("p", {
                            className: "text-xs text-muted-foreground",
                            children: "Professional network"
                        })]
                    }), (0, t.jsxs)("a", {
                        href: "https://github.com/Sassmirr",
                        target: "_blank",
                        className: "glass-card group p-6 rounded-2xl border border-white/10 hover:border-white/40 transition-all text-center",
                        children: [(0, t.jsx)(n.Github, {
                            size: 28,
                            className: "mx-auto mb-4 text-muted-foreground group-hover:text-white transition-colors duration-300"
                        }), (0, t.jsx)("h3", {
                            className: "font-semibold mb-1 group-hover:text-white transition-colors",
                            children: "GitHub"
                        }), (0, t.jsx)("p", {
                            className: "text-xs text-muted-foreground",
                            children: "Code & projects"
                        })]
                    }), (0, t.jsxs)("a", {
                        href: "https://www.instagram.com/sassmirr",
                        target: "_blank",
                        className: "glass-card group p-6 rounded-2xl border border-white/10 hover:border-pink-500/60 transition-all text-center",
                        children: [(0, t.jsx)(l, {
                            size: 28,
                            className: "mx-auto mb-4 text-muted-foreground group-hover:text-pink-500 transition-colors duration-300"
                        }), (0, t.jsx)("h3", {
                            className: "font-semibold mb-1 group-hover:text-pink-500 transition-colors",
                            children: "Instagram"
                        }), (0, t.jsx)("p", {
                            className: "text-xs text-muted-foreground",
                            children: "Lifestyle & personality"
                        })]
                    })]
                }), (0, t.jsxs)("div", {
                    className: "max-w-3xl mx-auto glass-card p-8 rounded-3xl border border-white/10",
                    children: [(0, t.jsxs)("form", {
                        onSubmit: x,
                        className: "space-y-6",
                        children: [(0, t.jsxs)("div", {
                            className: "grid md:grid-cols-2 gap-6",
                            children: [(0, t.jsxs)("div", {
                                children: [(0, t.jsx)("label", {
                                    className: "text-sm font-medium mb-2 block",
                                    children: "Name"
                                }), (0, t.jsx)("input", {
                                    name: "name",
                                    value: e.name,
                                    onChange: g,
                                    required: !0,
                                    className: "w-full px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-[hsl(var(--luxury-purple-2))]/50",
                                    placeholder: "Your name"
                                })]
                            }), (0, t.jsxs)("div", {
                                children: [(0, t.jsx)("label", {
                                    className: "text-sm font-medium mb-2 block",
                                    children: "Email"
                                }), (0, t.jsx)("input", {
                                    name: "email",
                                    type: "email",
                                    value: e.email,
                                    onChange: g,
                                    required: !0,
                                    className: "w-full px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-[hsl(var(--luxury-purple-2))]/50",
                                    placeholder: "your@email.com"
                                })]
                            })]
                        }), (0, t.jsxs)("div", {
                            children: [(0, t.jsx)("label", {
                                className: "text-sm font-medium mb-2 block",
                                children: "Subject"
                            }), (0, t.jsx)("input", {
                                name: "subject",
                                value: e.subject,
                                onChange: g,
                                required: !0,
                                className: "w-full px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-[hsl(var(--luxury-purple-2))]/50",
                                placeholder: "Project / hiring / collaboration"
                            })]
                        }), (0, t.jsxs)("div", {
                            children: [(0, t.jsx)("label", {
                                className: "text-sm font-medium mb-2 block",
                                children: "Message"
                            }), (0, t.jsx)("textarea", {
                                name: "message",
                                rows: 5,
                                value: e.message,
                                onChange: g,
                                required: !0,
                                className: "w-full px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-[hsl(var(--luxury-purple-2))]/50 resize-none",
                                placeholder: "Tell me what you're building or looking for..."
                            })]
                        }), (0, t.jsx)("div", {
                            className: "text-center pt-4",
                            children: (0, t.jsx)("button", {
                                type: "submit",
                                disabled: o,
                                className: "neon-btn px-8 py-3",
                                children: o ? "Sending..." : "Send Message"
                            })
                        })]
                    }), c && (0, t.jsx)("div", {
                        className: "mt-6 text-center p-4 rounded-xl bg-green-500/10 border border-green-500/30",
                        children: (0, t.jsx)("p", {
                            className: "text-green-400 font-medium",
                            children: "Message received. Samir will respond within 24 hours."
                        })
                    }), m && (0, t.jsx)("div", {
                        className: "mt-6 text-center p-4 rounded-xl bg-red-500/10 border border-red-500/30",
                        children: (0, t.jsx)("p", {
                            className: "text-red-400",
                            children: m
                        })
                    })]
                }), (0, t.jsx)("div", {
                    className: "text-center pt-10",
                    children: (0, t.jsxs)("p", {
                        className: "text-sm text-muted-foreground",
                        children: ["© ", new Date().getFullYear(), " Samir Gajjar — Built with obsession."]
                    })
                })]
            })
        })
    }
    e.s(["ContactSection", () => o], 57841)
}]);