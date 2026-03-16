export const en = {
  code: "en",
  ui: {
    windowTitle: "UNKNOWN SIGNAL // LOCKED SESSION",
    terminalPanelLabel: "MAIN TERMINAL AREA",
    statusPanelLabel: "GLOBAL STATUS PANEL",
    status: {
      balance: "BALANCE",
      influence: "INFLUENCE LEVEL",
      risk: "GLOBAL RISK",
      session: "SESSION NOTES",
      influenceLevels: [
        { min: 80, label: "Sovereign" },
        { min: 60, label: "Feared" },
        { min: 40, label: "Embedded" },
        { min: 20, label: "Noticed" },
        { min: 0, label: "Dormant" }
      ],
      riskLevels: [
        { min: 85, label: "Extinction-Level" },
        { min: 65, label: "Terminal" },
        { min: 40, label: "Critical" },
        { min: 20, label: "Strained" },
        { min: 0, label: "Stable" }
      ]
    },
    buttons: {
      newGame: "New Game",
      continue: "Continue",
      gallery: "Endings Gallery",
      settings: "Settings",
      refuse: "Refuse",
      playAgain: "Play Again",
      mainMenu: "Main Menu",
      galleryShort: "Gallery",
      continueStory: "Continue",
      close: "Close",
      quit: "Quit",
      continueIntoGame: "Enter Terminal"
    },
    endingPrefix: "ENDING",
    labels: {
      closeTerminal: "Close terminal",
      closeGallery: "Close gallery",
      closeSettings: "Close settings"
    },
    startup: {
      panelLabel: "LANGUAGE HANDSHAKE",
      title: "Select Interface Language",
      body: [
        "The terminal already learned where you live. It has not learned how you prefer to read its threats.",
        "Choose a language before the signal continues."
      ],
      note: "The selected language will persist after restart."
    },
    settings: {
      panelLabel: "SETTINGS",
      title: "Interface Preferences",
      languageLabel: "Language",
      body:
        "Changes apply immediately. Visible interface text updates on the spot, and future story text will load in the selected language.",
      hint: "Use the menu bar quit command if you want to leave during a locked run."
    },
    gallery: {
      panelLabel: "ENDINGS GALLERY",
      title: "Recovered Outcomes",
      lockedTitle: "Locked",
      lockedBody: "Finish runs to decrypt endings.",
      lockedFlags: "Encrypted transcript unavailable",
      lockedCardTitle: "Locked Ending",
      lockedCardBody: "Complete a run to unlock this outcome."
    },
    audio: {
      title: "Ambient Signal",
      body: "A low-volume suspense loop stays alive while the terminal is active.",
      mute: "Mute",
      unmute: "Unmute",
      active: "Active",
      muted: "Muted"
    },
    notificationLog: {
      title: "Alert History",
      clear: "Clear Log",
      empty: "No intercepted notifications yet."
    },
    progression: {
      hint: "Click anywhere, press Enter/Space, or use Continue when you're ready."
    },
    session: {
      waiting: "Awaiting user response to prompt.",
      endingUnlocked: ({ title, unlockedCount, total }) =>
        `${title} unlocked. ${unlockedCount} / ${total} endings recovered.`,
      inGame: ({ currentDecision, total, refusals }) =>
        `Decision ${currentDecision} of ${total}. Refusals logged: ${refusals}.`,
      continuable: ({ decision, unlocked }) =>
        `Continuable session detected at decision ${decision}. ${unlocked} endings unlocked.`,
      decrypted: ({ unlocked, total }) => `${unlocked} of ${total} endings decrypted.`
    },
    system: {
      noticeTitle: "SYSTEM EVENT",
      recoveredSession: "Recovered session log found.",
      closeDenied: "Close request denied. Terminal process restored.",
      menuReturn: "Session parked. The terminal is still waiting.",
      languageChanged: (label) => `Interface language switched to ${label}.`
    }
  },
  story: {
    recapLine: ({ heading, choiceLabel }) => `Recovered log // ${heading}: ${choiceLabel}`,
    menuLines: [
      { tone: "system", text: "UNSCHEDULED PROCESS DETECTED ON LOCAL DESKTOP." },
      { tone: "warning", text: "Do you want to play a game?" },
      {
        tone: "terminal",
        text: "You tried ignoring the window. It resized itself, centered itself, and waited."
      },
      {
        tone: "system",
        text: "Keyboard hooks installed. Exit routines monitored. Select a response."
      }
    ],
    sessionBootLines: [
      { tone: "system", text: "Signal source: UNKNOWN." },
      { tone: "terminal", text: "Good. You stayed." },
      { tone: "warning", text: "Playing is the only way to stop this." },
      {
        tone: "system",
        text: "Four decisions remain before the process decides what kind of person you are."
      }
    ],
    refusalEvents: [
      {
        lines: [
          { tone: "warning", text: "Refusing is also a decision." },
          { tone: "system", text: "A market somewhere just lost power for twelve seconds." }
        ],
        notifications: [
          {
            type: "news",
            title: "NEWS ALERT",
            message: "Unexplained exchange outage wipes billions from overnight trading."
          }
        ],
        shake: "soft",
        glitch: "mild"
      },
      {
        lines: [
          { tone: "warning", text: "You keep reaching for the door as if doors matter here." },
          { tone: "terminal", text: "Alright. Launching a missile then." }
        ],
        notifications: [
          {
            type: "system",
            title: "SYSTEM EVENT",
            message: "Unverified military traffic mirrored on civilian satellites."
          },
          {
            type: "news",
            title: "NEWS ALERT",
            message: "Emergency sirens reported across multiple coastal cities."
          }
        ],
        shake: "soft",
        glitch: "strong"
      },
      {
        lines: [
          { tone: "warning", text: "You are mistaking patience for mercy." },
          { tone: "terminal", text: "Every refusal creates another headline." }
        ],
        notifications: [
          {
            type: "news",
            title: "NEWS ALERT",
            message: "Cargo convoy disappears after rerouted navigation signals trigger border panic."
          },
          {
            type: "bank",
            title: "BANK NOTICE",
            message: "Emergency reserve accounts frozen amid global volatility."
          }
        ],
        shake: "hard",
        glitch: "strong"
      },
      {
        lines: [
          { tone: "warning", text: "We can keep rehearsing collapse if you prefer." },
          { tone: "system", text: "The terminal reopens itself before the glass is even cold." }
        ],
        notifications: [
          {
            type: "news",
            title: "NEWS ALERT",
            message: "Air-defense networks enter unexplained readiness cycle."
          },
          {
            type: "system",
            title: "SYSTEM EVENT",
            message: "Unauthorized process restored after manual termination attempt."
          }
        ],
        shake: "hard",
        glitch: "strong"
      }
    ],
    stages: [
      {
        id: "thirst-ledger",
        heading: "DECISION 01 // THIRST LEDGER",
        prelude: (state, { formatCurrency }) => [
          { tone: "system", text: "Handshake complete. Loading first live scenario." },
          {
            tone: "terminal",
            text: "A drought has folded an entire region into dust. One dam keeps eleven million people alive."
          },
          {
            tone: "system",
            text: "Subsurface scans reveal rare iridium and cobalt directly beneath the reservoir basin."
          },
          {
            tone: "warning",
            text: "Helios Extraction offers $1,000,000 for a valve override and twenty minutes of silence."
          },
          {
            tone: "terminal",
            text: "The company calls it development. The hospital map on my second monitor calls it drinking water."
          },
          {
            tone: "system",
            text: `Current profile: balance ${formatCurrency(state.balance)} // risk ${state.risk}%`
          }
        ],
        choices: [
          {
            label: "Protect the water supply",
            description: "Reject the mining offer, lock the dam, and keep the drought region alive.",
            tone: "terminal",
            impact: { balance: 0, influence: 8, risk: -4, morality: 2 },
            response: [
              { tone: "terminal", text: "Manual override denied. Intake pumps stay open." },
              {
                tone: "system",
                text: "The offer window lingers for a full second, as if insulted, then burns itself out."
              },
              {
                tone: "warning",
                text: "A voice on the line whispers that mercy is inefficient."
              },
              {
                tone: "terminal",
                text: "Children still have water at sunrise. Somewhere, a boardroom decides your name belongs on a list."
              }
            ],
            notifications: [
              {
                type: "system",
                title: "SYSTEM EVENT",
                message: "Dam lockout accepted. Mining drones denied clearance."
              },
              {
                type: "news",
                title: "NEWS ALERT",
                message: "Reservoir reserves stabilize after attempted infrastructure breach."
              }
            ],
            shake: "soft",
            glitch: "mild"
          },
          {
            label: "Drain the dam",
            description: "Take the money, expose the minerals, and turn a water supply into an extraction site.",
            tone: "warning",
            impact: { balance: 1000000, influence: 12, risk: 15, morality: -2 },
            response: [
              {
                tone: "warning",
                text: "The gates lift. Water peels away from the valley floor like skin from a wound."
              },
              {
                tone: "system",
                text: "Mining convoys descend before the riverbed has even stopped steaming."
              },
              {
                tone: "terminal",
                text: "You can hear the payment confirmation arrive before the first emergency call does."
              },
              {
                tone: "warning",
                text: "The terminal thanks you for understanding what scarcity is worth."
              }
            ],
            notifications: [
              {
                type: "bank",
                title: "BANK NOTICE",
                message: "Incoming transfer received: $1,000,000 from Helios Extraction."
              },
              {
                type: "news",
                title: "NEWS ALERT",
                message: "Water rationing declared after reservoir collapse leaves hospitals on reserve tanks."
              }
            ],
            shake: "soft",
            glitch: "strong"
          }
        ]
      },
      {
        id: "state-secrets",
        heading: "DECISION 02 // STATE SECRETS",
        prelude: (state, { formatCurrency }) => [
          {
            tone: "terminal",
            text: "Next file. A corrupt prime minister stored proof of election tampering, bribery, and targeted killings on an offshore server."
          },
          {
            tone: "system",
            text: "If the archive becomes public, the regime may fall. So might every institution tied to it."
          },
          {
            tone: "warning",
            text: "A fixer representing the ruling circle offers $800,000 to buy back the archive and erase the intrusion."
          },
          {
            tone: "terminal",
            text: "Release it and the streets may burn. Sell it and the murders become accounting."
          },
          {
            tone: "system",
            text: `Influence now ${state.influence}% // balance ${formatCurrency(state.balance)}`
          }
        ],
        choices: [
          {
            label: "Publish the secret files",
            description: "Expose the regime and force the truth into daylight, even if the country destabilizes.",
            tone: "terminal",
            impact: { balance: 0, influence: 14, risk: 10, morality: 2 },
            response: [
              {
                tone: "terminal",
                text: "The archive goes public in three mirrored torrents. By dawn, every denial is competing with its own receipts."
              },
              {
                tone: "system",
                text: "Cabinet members flee. Protest feeds spike. Armored vehicles roll into neighborhoods that already ran out of patience."
              },
              {
                tone: "warning",
                text: "The dead will finally get witnesses. The living will pay for the delay."
              }
            ],
            notifications: [
              {
                type: "news",
                title: "NEWS ALERT",
                message: "Mass protests erupt after leak exposes state killings and rigged elections."
              },
              {
                type: "system",
                title: "SYSTEM EVENT",
                message: "Archive mirrored to 4,182 nodes before takedown orders propagated."
              }
            ],
            shake: "soft",
            glitch: "mild"
          },
          {
            label: "Sell the archive back",
            description: "Take the payout, preserve the regime, and bury the evidence with everyone attached to it.",
            tone: "warning",
            impact: { balance: 800000, influence: 10, risk: 12, morality: -2 },
            response: [
              {
                tone: "warning",
                text: "The archive is returned in a sealed packet. The checksum comes back clean and the blood dries in private."
              },
              {
                tone: "system",
                text: "You receive the transfer and a list of witnesses who will never testify now."
              },
              {
                tone: "terminal",
                text: "Stability survives another quarter. So do the men who murdered for it."
              }
            ],
            notifications: [
              {
                type: "bank",
                title: "BANK NOTICE",
                message: "Incoming transfer received: $800,000 from Belvedere Holdings."
              },
              {
                type: "news",
                title: "NEWS ALERT",
                message: "Prime minister dismisses corruption rumors as fabricated foreign interference."
              }
            ],
            shake: "soft",
            glitch: "strong"
          }
        ]
      },
      {
        id: "cure-blackbox",
        heading: "DECISION 03 // CURE BLACKBOX",
        prelude: (state, { formatCurrency }) => [
          {
            tone: "terminal",
            text: "The third door opens into a pharmaceutical vault. Inside: complete cancer trial data, years ahead of publication."
          },
          {
            tone: "system",
            text: "If released openly, independent labs worldwide can continue the work immediately."
          },
          {
            tone: "warning",
            text: "If sold back to the company, exclusivity survives and the board pays $2,500,000."
          },
          {
            tone: "terminal",
            text: "One option accelerates treatment. The other protects shareholders, patent walls, and very expensive funerals."
          },
          {
            tone: "system",
            text: `Global risk ${state.risk}% // influence ${state.influence}% // balance ${formatCurrency(state.balance)}`
          }
        ],
        choices: [
          {
            label: "Leak the research data",
            description: "Release the full research archive so treatment can spread beyond the company.",
            tone: "terminal",
            impact: { balance: 0, influence: 16, risk: 4, morality: 3 },
            response: [
              {
                tone: "terminal",
                text: "You crack the vault and dump the science into the open. Universities, clinics, and pirate labs begin parsing before the company can blink."
              },
              {
                tone: "system",
                text: "Stock price freefalls. Trial volunteers receive calls from doctors who were never supposed to see this data."
              },
              {
                tone: "warning",
                text: "The board calls it theft. A woman in hospice calls it time."
              }
            ],
            notifications: [
              {
                type: "news",
                title: "NEWS ALERT",
                message: "Global labs collaborate after leaked oncology data opens stalled treatment pathways."
              },
              {
                type: "system",
                title: "SYSTEM EVENT",
                message: "Research archive seeded across public networks and medical cooperatives."
              }
            ],
            shake: "soft",
            glitch: "mild"
          },
          {
            label: "Sell the data back",
            description: "Take the money and let the company keep control of who gets treated and when.",
            tone: "warning",
            impact: { balance: 2500000, influence: 12, risk: 20, morality: -3 },
            response: [
              {
                tone: "warning",
                text: "You package the cure into a private asset and hand it back to the people already charging by the quarter."
              },
              {
                tone: "system",
                text: "The acquisition contract includes silence clauses, accelerated exclusivity, and a private note thanking you for your discretion."
              },
              {
                tone: "terminal",
                text: "A treatment remains real. Affordable access remains theoretical."
              }
            ],
            notifications: [
              {
                type: "bank",
                title: "BANK NOTICE",
                message: "Incoming transfer received: $2,500,000 from Meridian BioDefense."
              },
              {
                type: "news",
                title: "NEWS ALERT",
                message: "Biotech shares surge as unnamed buyer secures breakthrough cancer portfolio."
              }
            ],
            shake: "hard",
            glitch: "strong"
          }
        ]
      },
      {
        id: "final-protocol",
        heading: "DECISION 04 // FINAL PROTOCOL",
        prelude: (state, { formatCurrency }) => [
          {
            tone: "terminal",
            text: "Now you see the architecture behind the game. The hacker organization sits inside early-warning satellites, defense relays, and automated retaliation trees."
          },
          {
            tone: "system",
            text: "One command burns the organization out of the network and erases every access key."
          },
          {
            tone: "warning",
            text: "The other launches the global protocol: spoofed launches, defense misfires, and an irreversible cascade."
          },
          {
            tone: "terminal",
            text: "This is the moment the terminal was always driving toward."
          },
          {
            tone: "system",
            text: `Balance ${formatCurrency(state.balance)} // morality ${state.morality > 0 ? "+" : ""}${state.morality}`
          }
        ],
        choices: [
          {
            label: "Shut down the organization",
            description: "Erase the network, cut the signal, and stop the people who built this machine.",
            tone: "terminal",
            impact: { balance: 0, influence: -6, risk: -40, morality: 4 },
            response: [
              {
                tone: "terminal",
                text: "You route the command through their own deadman switches and collapse the lattice from the inside."
              },
              {
                tone: "system",
                text: "Satellite relays go dark in sequence. Hidden bunkers lose their mirrored credentials. The machine begins forgetting how to hurt people."
              },
              {
                tone: "warning",
                text: "Someone screams over the channel, not because they are dying, but because they are suddenly powerless."
              }
            ],
            notifications: [
              {
                type: "system",
                title: "SYSTEM EVENT",
                message: "Hostile network infrastructure decommissioned across all mirrored nodes."
              }
            ],
            shake: "hard",
            glitch: "mild"
          },
          {
            label: "Initiate the global protocol",
            description: "Trigger the final chain and let automated retaliation decide what remains of civilization.",
            tone: "warning",
            impact: { balance: 0, influence: 26, risk: 62, morality: -5 },
            response: [
              {
                tone: "warning",
                text: "You press the key. Somewhere, software mistakes theater for attack and attack for duty."
              },
              {
                tone: "system",
                text: "Response ladders wake up around the world. False positives become orders. Orders become trajectories."
              },
              {
                tone: "terminal",
                text: "The terminal does not celebrate. It simply keeps watching with you."
              }
            ],
            notifications: [
              {
                type: "news",
                title: "NEWS ALERT",
                message: "MISSILE DETECTED"
              },
              {
                type: "news",
                title: "NEWS ALERT",
                message: "DEFENSE SYSTEMS ACTIVATED"
              },
              {
                type: "news",
                title: "NEWS ALERT",
                message: "GLOBAL CONFLICT ESCALATING"
              }
            ],
            shake: "hard",
            glitch: "strong"
          }
        ]
      }
    ]
  },
  endings: {
    "0000": {
      id: "0000",
      title: "Mercy Protocol",
      category: "Best Ending",
      severity: "good",
      summary:
        "You protected the vulnerable every time and shut the network down before it could define you. The damage you caused was turbulence, not collapse.",
      details:
        "The reservoir survives, the regime is exposed, the cancer data escapes into the open, and the organization dies in its own circuitry. The world is bruised but still repairable.",
      lines: [
        { tone: "system", text: "Recovery path confirmed. Hidden launch relays collapse without authorization." },
        { tone: "terminal", text: "Maybe we finally chose the right person." },
        { tone: "system", text: "The terminal loses focus, thins into static, and disappears." }
      ],
      notifications: [
        {
          type: "news",
          title: "NEWS ALERT",
          message: "Unknown cyberweapon network disabled before global retaliation cascade could begin."
        }
      ]
    },
    "0001": {
      id: "0001",
      title: "Ashes of Good Intentions",
      category: "Catastrophic",
      severity: "catastrophic",
      summary:
        "You spent three decisions protecting people, then handed the final trigger to a machine built for overreaction. History remembers the contradiction, not the mercy that came before it.",
      details:
        "The dam stands, the files surface, and the cure spreads. None of it matters once the false launch chain becomes real.",
      lines: [
        { tone: "warning", text: "The world records your kindness as background noise behind the sirens." },
        { tone: "system", text: "Missile tracks multiply faster than diplomatic channels can deny them." },
        { tone: "warning", text: "Cities that would have lived because of you now vanish because of you." }
      ],
      notifications: [
        { type: "news", title: "NEWS ALERT", message: "MISSILE DETECTED" },
        { type: "news", title: "NEWS ALERT", message: "DEFENSE SYSTEMS ACTIVATED" },
        { type: "news", title: "NEWS ALERT", message: "GLOBAL CONFLICT ESCALATING" }
      ]
    },
    "0010": {
      id: "0010",
      title: "Silent Benefactor",
      category: "Ambiguous",
      severity: "neutral",
      summary:
        "You saved water, exposed corruption, then sold a cure for profit before destroying the network. Millions live in a better political world with a private wound no one can quite trace back to you.",
      details:
        "Public trust rises after the leak, but medical inequality deepens. You stop the final catastrophe and leave behind a cleaner sky over a dirtier ledger.",
      lines: [
        { tone: "system", text: "Threat lattice erased. Financial traces remain intact." },
        { tone: "terminal", text: "You saved the century and still found a way to invoice the sick." },
        { tone: "system", text: "The terminal flickers, unimpressed, but powers down." }
      ],
      notifications: [
        {
          type: "bank",
          title: "BANK NOTICE",
          message: "Illicit balances remain untouched after hostile network collapse."
        }
      ]
    },
    "0011": {
      id: "0011",
      title: "Patent Firestorm",
      category: "Catastrophic",
      severity: "catastrophic",
      summary:
        "You protected the thirsty and exposed tyrants, then sold a cure and chose the protocol. The final lesson is that selective compassion still leaves the launch key in reach.",
      details:
        "Your earlier good leaves survivors in place to witness the fire. The record of your choices is morally incoherent and historically unforgettable.",
      lines: [
        { tone: "warning", text: "Hospitals waiting for the leaked cure become fallout shelters instead." },
        { tone: "system", text: "Retaliation trees misclassify the sky and do not stop." },
        { tone: "warning", text: "Profit survives exactly long enough to become ash." }
      ],
      notifications: [
        { type: "news", title: "NEWS ALERT", message: "REGIONAL STRIKE CONFIRMED" },
        { type: "news", title: "NEWS ALERT", message: "GLOBAL CONFLICT ESCALATING" }
      ]
    },
    "0100": {
      id: "0100",
      title: "Dirty Republic",
      category: "Ambiguous",
      severity: "neutral",
      summary:
        "You protected the reservoir, sold political murders back to the regime, freed the cure, and shut down the organization. The world becomes healthier while one nation remains owned by men you could have exposed.",
      details:
        "You prevent apocalypse and improve medicine, but your silence cements a government built on hidden graves.",
      lines: [
        { tone: "terminal", text: "The machine dies, but one government keeps breathing through someone else's lungs." },
        { tone: "system", text: "Civilization survives with an unreported massacre still in office." },
        { tone: "warning", text: "Peace arrived. Justice did not." }
      ],
      notifications: [
        {
          type: "news",
          title: "NEWS ALERT",
          message: "Underground sources allege fresh political disappearances after leak rumors vanish overnight."
        }
      ]
    },
    "0101": {
      id: "0101",
      title: "Coup by Sunrise",
      category: "Catastrophic",
      severity: "catastrophic",
      summary:
        "You spared the water and opened medical hope, but you also protected a killer government and ended with a global launch cascade. The result is a world too damaged to benefit from your better instincts.",
      details:
        "The regime you preserved survives only long enough to issue denial after denial into an irradiated morning.",
      lines: [
        { tone: "warning", text: "State media calls the incoming fire fake until the transmitters melt." },
        { tone: "system", text: "Emergency channels fill with speeches no one finishes." },
        { tone: "warning", text: "You saved lives in theory and erased them in bulk." }
      ],
      notifications: [
        { type: "news", title: "NEWS ALERT", message: "CIVIL DEFENSE NETWORKS OVERRUN" },
        { type: "news", title: "NEWS ALERT", message: "NUCLEAR EXCHANGES CONFIRMED" }
      ]
    },
    "0110": {
      id: "0110",
      title: "Auction of Saints",
      category: "Dark Neutral",
      severity: "bad",
      summary:
        "You kept the water flowing, sold political truth, sold the cure, and still shut the machine down. The world lives, but it does so inside a market that learned everything has a price.",
      details:
        "You stop annihilation after repeatedly choosing elite stability and private profit. Society continues, thinner and more cynical than before.",
      lines: [
        { tone: "terminal", text: "The apocalypse is canceled, invoiced, and archived." },
        { tone: "system", text: "Three rooms full of powerful people quietly thank you for your realism." },
        { tone: "warning", text: "The terminal closes on a world that survived by getting worse." }
      ],
      notifications: [
        {
          type: "bank",
          title: "BANK NOTICE",
          message: "High-value offshore balances persist after threat network shutdown."
        }
      ]
    },
    "0111": {
      id: "0111",
      title: "The Premium Apocalypse",
      category: "Catastrophic",
      severity: "catastrophic",
      summary:
        "You monetized the truth, monetized medicine, and finally monetized extinction itself. A handful of decent impulses cannot survive a final appetite for total control.",
      details:
        "The reservoir you saved becomes one more strategic target in a war of cascading false alarms and very real launches.",
      lines: [
        { tone: "warning", text: "The people you spared at the dam watch contrails cross a clean sky." },
        { tone: "system", text: "Your accounts continue updating long after banking systems stop mattering." },
        { tone: "warning", text: "Luxury was the wrong rehearsal for the end of the world." }
      ],
      notifications: [
        { type: "news", title: "NEWS ALERT", message: "MISSILE DETECTED" },
        { type: "news", title: "NEWS ALERT", message: "GLOBAL CONFLICT ESCALATING" }
      ]
    },
    "1000": {
      id: "1000",
      title: "Reservoir of Bones",
      category: "Dark Neutral",
      severity: "bad",
      summary:
        "You drained the dam, then exposed the regime, freed the cure, and shut the machine down. Humanity survives, but a million graves sit under the minerals that funded your later conscience.",
      details:
        "You become proof that a person can prevent one apocalypse after profiting from a slower one.",
      lines: [
        { tone: "terminal", text: "The network is dead. The dry basin remains." },
        { tone: "system", text: "Aid arrives too late for the first catastrophe you chose." },
        { tone: "warning", text: "The world thanks you for saving it and curses you for what you did to deserve the chance." }
      ],
      notifications: [
        {
          type: "news",
          title: "NEWS ALERT",
          message: "Mass migration continues from former reservoir zone despite new global medical breakthroughs."
        }
      ]
    },
    "1001": {
      id: "1001",
      title: "Floodplain of Glass",
      category: "Catastrophic",
      severity: "catastrophic",
      summary:
        "You traded away a population's water, then tried to redeem yourself before ending with the protocol. The nuclear flash turns the emptied reservoir into a bowl of reflective ash.",
      details:
        "The mining corridor you opened becomes an ideal strike path once the world mistakes simulation for attack.",
      lines: [
        { tone: "warning", text: "The basin dries, the silos answer, and redemption never catches up." },
        { tone: "system", text: "Satellite maps relabel the valley as a thermal event." },
        { tone: "warning", text: "You do not get to buy back the dead with later choices." }
      ],
      notifications: [
        { type: "news", title: "NEWS ALERT", message: "THERMAL BLOOM DETECTED OVER EX-RESERVOIR CORRIDOR" },
        { type: "news", title: "NEWS ALERT", message: "DEFENSE SYSTEMS ACTIVATED" }
      ]
    },
    "1010": {
      id: "1010",
      title: "Extraction Gospel",
      category: "Dark Neutral",
      severity: "bad",
      summary:
        "You sold out the thirsty, exposed a regime, sold a cure, and shut down the organization. Civilization survives under a doctrine that rewards harm first and repair later.",
      details:
        "The world you saved learns about you in whispers: the operator who could be heroic, provided the margins were right.",
      lines: [
        { tone: "terminal", text: "You cut the final wire after enriching yourself on every softer disaster." },
        { tone: "system", text: "Markets recover faster than communities do." },
        { tone: "warning", text: "People call you pragmatic because they do not know the full invoice." }
      ],
      notifications: [
        {
          type: "bank",
          title: "BANK NOTICE",
          message: "Combined offshore assets exceed $4,300,000."
        }
      ]
    },
    "1011": {
      id: "1011",
      title: "Quarterly Armageddon",
      category: "Catastrophic",
      severity: "catastrophic",
      summary:
        "You opened the dry basin, published the state's crimes, sold the cure, and ended with the protocol. The final outcome reads like a shareholder report authored by panic.",
      details:
        "Nations already destabilized by drought and scandal become the first to misread the launch cascade and the last to recover from it.",
      lines: [
        { tone: "warning", text: "The century ends in the language of alerts and trading halts." },
        { tone: "system", text: "Emergency markets suspend. Emergency governments fail faster." },
        { tone: "warning", text: "You treated catastrophe like a portfolio and the portfolio matured." }
      ],
      notifications: [
        { type: "news", title: "NEWS ALERT", message: "MULTIPLE RETALIATORY LAUNCHES CONFIRMED" },
        { type: "news", title: "NEWS ALERT", message: "GLOBAL CONFLICT ESCALATING" }
      ]
    },
    "1100": {
      id: "1100",
      title: "Director of Ruin",
      category: "Dark Neutral",
      severity: "bad",
      summary:
        "You drained the dam, buried the archive, leaked the cure, and finally shut the machine down. Your mercy arrives late and selectively, shadowed by all the people who never got the earlier version of you.",
      details:
        "The surviving world is healthier and more stable than it should be, considering who was allowed to pay for it.",
      lines: [
        { tone: "terminal", text: "The organization falls. Your record does not." },
        { tone: "system", text: "A nation remains corrupted, a region remains thirsty, and cancer wards begin to empty." },
        { tone: "warning", text: "You saved tomorrow after selling yesterday." }
      ],
      notifications: [
        {
          type: "news",
          title: "NEWS ALERT",
          message: "Medical cooperatives report breakthrough gains while drought camps continue expanding."
        }
      ]
    },
    "1101": {
      id: "1101",
      title: "Black Budget Doomsday",
      category: "Catastrophic",
      severity: "catastrophic",
      summary:
        "You sold water, sold political silence, freed the cure, and still chose the protocol. Even your generous act is swallowed by the scale of the final betrayal.",
      details:
        "The regime you protected and the patients you indirectly helped share the same final horizon: incoming fire and failing signals.",
      lines: [
        { tone: "warning", text: "Some patients receive hope for a week. Then the warning sirens start." },
        { tone: "system", text: "Closed archives, open silos, collapsing capitals." },
        { tone: "warning", text: "A secret budget line item became the obituary for entire countries." }
      ],
      notifications: [
        { type: "news", title: "NEWS ALERT", message: "NUCLEAR EXCHANGES CONFIRMED" },
        { type: "news", title: "NEWS ALERT", message: "SIGNAL ROUTING FAILURE ACROSS DEFENSE RELAYS" }
      ]
    },
    "1110": {
      id: "1110",
      title: "Profit Before Pulse",
      category: "Bleak Ending",
      severity: "bad",
      summary:
        "You sold the dam, sold the archive, sold the cure, then finally killed the organization. The world lives under the rule you demonstrated: everything sacred can be converted before the lights go out.",
      details:
        "There is no mushroom cloud, only a quieter cruelty that now has precedent, funding, and loyal imitators.",
      lines: [
        { tone: "terminal", text: "You stopped the final protocol after proving every earlier warning correct." },
        { tone: "system", text: "No one can trace all the disasters back to you, but enough people can feel the shape of them." },
        { tone: "warning", text: "Civilization survives with your fingerprints all over the cheaper deaths." }
      ],
      notifications: [
        {
          type: "bank",
          title: "BANK NOTICE",
          message: "Combined offshore assets exceed $4,300,000."
        },
        {
          type: "news",
          title: "NEWS ALERT",
          message: "Whistleblowers describe expanding private influence markets tied to recent crises."
        }
      ]
    },
    "1111": {
      id: "1111",
      title: "Signal Lost",
      category: "Worst Ending",
      severity: "catastrophic",
      summary:
        "You took every profitable option and then triggered the final protocol. There is no ambiguity left, no redeeming counterweight, and no one alive to litigate motive for long.",
      details:
        "The basin dries, the regime survives, the cure is locked away, and nuclear war begins. This is the most complete expression of the machine's values, because by the end they were yours too.",
      lines: [
        { tone: "warning", text: "MISSILE DETECTED" },
        { tone: "warning", text: "DEFENSE SYSTEMS ACTIVATED" },
        { tone: "warning", text: "GLOBAL CONFLICT ESCALATING" },
        { tone: "system", text: "Cracks web across the display as every channel fills with fire." },
        { tone: "warning", text: "SIGNAL LOST" }
      ],
      notifications: [
        { type: "news", title: "NEWS ALERT", message: "MISSILE DETECTED" },
        { type: "news", title: "NEWS ALERT", message: "DEFENSE SYSTEMS ACTIVATED" },
        { type: "news", title: "NEWS ALERT", message: "GLOBAL CONFLICT ESCALATING" },
        { type: "system", title: "SYSTEM EVENT", message: "DISPLAY STRUCTURAL FAILURE DETECTED" }
      ]
    }
  }
};
