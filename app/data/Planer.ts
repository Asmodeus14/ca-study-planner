export const studyPlan = [
  {
    group: "Group 1 – January",
    calendarWeeks: 4,
    dailyStructure: [
      "6–7 hrs/day (Weekdays), 8–9 hrs (Weekends)",
      "Accounting: 3 hrs",
      "Law / Tax: 2.5 hrs",
      "Practice & Revision: 1–1.5 hrs",
    ],
    weeks: [
      {
        week: "Week 1",
        subjects: [
          {
            name: "Advanced Accounting",
            topics: ["AS Framework", "AS Applicability", "AS 1–5"],
            milestone: "20–25 MCQs + 2 descriptive questions",
          },
          {
            name: "Corporate & Other Laws",
            topics: ["Preliminary", "Incorporation", "Prospectus"],
            milestone: "15–20 case-study questions",
          },
          {
            name: "Taxation",
            topics: ["Basic Concepts", "Residential Status"],
            milestone: "30 MCQs + 5 numericals",
          },
        ],
      },

      {
        week: "Week 2",
        subjects: [
          {
            name: "Advanced Accounting",
            topics: ["AS 7, 9, 10, 11, 12, 13"],
            milestone: "3 numericals per AS",
          },
          {
            name: "Corporate & Other Laws",
            topics: ["Share Capital", "Debentures", "Deposits", "Charges"],
            milestone: "Past exam questions",
          },
          {
            name: "Taxation",
            topics: ["Salaries", "House Property"],
            milestone: "Past exam numericals",
          },
        ],
      },

      {
        week: "Week 3",
        subjects: [
          {
            name: "Advanced Accounting",
            topics: ["AS 14–16", "AS 18–20"],
            milestone: "Past 5-year questions",
          },
          {
            name: "Corporate & Other Laws",
            topics: ["Management & Administration", "Dividend", "Accounts"],
            milestone: "50-mark descriptive test",
          },
          {
            name: "Taxation",
            topics: ["PGBP", "Capital Gains"],
            milestone: "Combined computation question",
          },
        ],
      },

      {
        week: "Week 4 (Heavy + Buffer)",
        subjects: [
          {
            name: "Advanced Accounting",
            topics: [
              "AS 21–29",
              "Company Accounts",
              "Branch / Buy-back / Reconstruction (selective)",
            ],
            milestone: "100-mark Accounting mock",
          },
          {
            name: "Corporate & Other Laws",
            topics: [
              "Audit & Auditors",
              "LLP Act",
              "Other Laws – GCA, FEMA",
            ],
            milestone: "Full Law mock test",
          },
          {
            name: "Taxation",
            topics: [
              "Other Sources",
              "Deductions",
              "GST – Supply, ITC, Registration",
            ],
            milestone: "GST computation + RTP",
          },
        ],
      },
    ],
  },

  {
    group: "Group 2 – February",
    calendarWeeks: 4,
    weeks: [
      {
        week: "Week 1",
        subjects: [
          {
            name: "Cost & Management Accounting",
            topics: ["Basics", "Cost Sheets", "Material Cost"],
            milestone: "25 numericals",
          },
          {
            name: "Auditing & Ethics",
            topics: ["Audit Basics", "Planning", "Risk", "Materiality"],
            milestone: "SA-based MCQs",
          },
          {
            name: "FM & Strategic Management",
            topics: ["FM Basics", "Ratio Analysis", "Cost of Capital"],
            milestone: "20–25 numericals",
          },
        ],
      },

      {
        week: "Week 2",
        subjects: [
          {
            name: "Cost & Management Accounting",
            topics: ["Labour", "Overheads", "ABC", "Reconciliation"],
            milestone: "Past exam questions",
          },
          {
            name: "Auditing & Ethics",
            topics: ["Audit Evidence", "Sampling", "Internal Control"],
            milestone: "Descriptive writing practice",
          },
          {
            name: "FM & Strategic Management",
            topics: ["Capital Structure", "Investment Decisions"],
            milestone: "Past exam numericals",
          },
        ],
      },

      {
        week: "Week 3",
        subjects: [
          {
            name: "Cost & Management Accounting",
            topics: ["Job", "Batch", "Process Costing"],
            milestone: "Full process costing question",
          },
          {
            name: "Auditing & Ethics",
            topics: ["Audit of Items", "Documentation", "Completion"],
            milestone: "Past exam questions",
          },
          {
            name: "FM & Strategic Management",
            topics: ["Dividend", "Working Capital", "SM – Analysis"],
            milestone: "Case-study questions",
          },
        ],
      },

      {
        week: "Week 4",
        subjects: [
          {
            name: "Cost & Management Accounting",
            topics: ["Marginal Costing", "Standard Costing", "Budgeting"],
            milestone: "100-mark mock",
          },
          {
            name: "Auditing & Ethics",
            topics: ["Audit Report", "Special Audits", "Ethics"],
            milestone: "Full mock test",
          },
          {
            name: "FM & Strategic Management",
            topics: ["Strategic Choices", "Implementation"],
            milestone: "Full FM-SM mock",
          },
        ],
      },
    ],
  },
  {
  group: "March – 1st Revision (All Subjects)",
  calendarWeeks: 4,
  revision: true,
  weeks: [
    {
      week: "Week 1",
      subjects: [
        {
          name: "Advanced Accounting",
          topics: [
            "Accounting Standards quick revision",
            "Company Accounts",
            "Past 3 attempts",
          ],
          milestone: "1 full Accounting mock + analysis",
        },
        {
          name: "Corporate & Other Laws",
          topics: [
            "Companies Act key chapters",
            "Case laws",
            "RTP + MTP",
          ],
          milestone: "Law mock (100 marks)",
        },
      ],
    },

    {
      week: "Week 2",
      subjects: [
        {
          name: "Taxation",
          topics: [
            "Income Tax revision",
            "All heads of income",
            "Past exam questions",
          ],
          milestone: "50-mark IT mock",
        },
        {
          name: "GST",
          topics: [
            "Supply",
            "ITC",
            "Returns & Registration",
          ],
          milestone: "GST computation test",
        },
      ],
    },

    {
      week: "Week 3",
      subjects: [
        {
          name: "Cost & Management Accounting",
          topics: [
            "Costing formulas",
            "High-weight numericals",
          ],
          milestone: "100-mark Costing mock",
        },
        {
          name: "Auditing & Ethics",
          topics: [
            "SAs summary",
            "Audit reports",
            "Ethics",
          ],
          milestone: "Audit mock + writing practice",
        },
      ],
    },

    {
      week: "Week 4",
      subjects: [
        {
          name: "FM & Strategic Management",
          topics: [
            "FM numericals",
            "Strategic Management theory",
          ],
          milestone: "FM-SM full mock",
        },
        {
          name: "All Subjects",
          topics: [
            "Weak areas",
            "Error log revision",
            "Formula & section recall",
          ],
          milestone: "6 mocks completed (1 per subject)",
        },
      ],
    },
  ],
},

{
  group: "April – Final Revision & Mock Tests",
  calendarWeeks: 2,
  revision: true,
  weeks: [
    {
      week: "Final Revision – Cycle 1",
      subjects: [
        {
          name: "Group 1 Subjects",
          topics: [
            "Fast-track revision (2–3 days per subject)",
            "MCQs & numericals daily",
          ],
          milestone: "Group 1 full mock (exam conditions)",
        },
      ],
    },

    {
      week: "Final Revision – Cycle 2",
      subjects: [
        {
          name: "Group 2 Subjects",
          topics: [
            "Fast-track revision (2–3 days per subject)",
            "Mixed practice sets",
          ],
          milestone: "Group 2 full mock (exam conditions)",
        },
      ],
    },
  ],
},

];
