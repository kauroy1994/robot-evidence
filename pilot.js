// Public aggregate tables. Each replay rule reuses the same 180 states.
// No raw trajectory, private model, or authentication material is included.
(function (root) {
  'use strict';
  const cells = {
  "shift0_load0_align0_brace0": {
    "n": 30,
    "success": 30,
    "depth_mm": 11.95981,
    "radial_mm": 0.4304,
    "slide_mm": 0,
    "brace_Ns": 0,
    "probe_Ns": 0
  },
  "shift0_load0_align1_brace0": {
    "n": 30,
    "success": 30,
    "depth_mm": 11.95942,
    "radial_mm": 0.43753,
    "slide_mm": 0,
    "brace_Ns": 0,
    "probe_Ns": 0
  },
  "shift0_load0_align0_brace1": {
    "n": 30,
    "success": 30,
    "depth_mm": 11.964,
    "radial_mm": 0.4304,
    "slide_mm": -0.00417,
    "brace_Ns": 0.0046,
    "probe_Ns": 0
  },
  "shift0_load0_align1_brace1": {
    "n": 30,
    "success": 30,
    "depth_mm": 11.96361,
    "radial_mm": 0.43753,
    "slide_mm": -0.00417,
    "brace_Ns": 0.0046,
    "probe_Ns": 0
  },
  "shift0_load1_align0_brace0": {
    "n": 30,
    "success": 0,
    "depth_mm": 3.83491,
    "radial_mm": 0.4304,
    "slide_mm": 8.1249,
    "brace_Ns": 0,
    "probe_Ns": 0
  },
  "shift0_load1_align1_brace0": {
    "n": 30,
    "success": 0,
    "depth_mm": 3.83452,
    "radial_mm": 0.43753,
    "slide_mm": 8.1249,
    "brace_Ns": 0,
    "probe_Ns": 0
  },
  "shift0_load1_align0_brace1": {
    "n": 30,
    "success": 30,
    "depth_mm": 11.56222,
    "radial_mm": 0.4304,
    "slide_mm": 0.39767,
    "brace_Ns": 2.32586,
    "probe_Ns": 0
  },
  "shift0_load1_align1_brace1": {
    "n": 30,
    "success": 30,
    "depth_mm": 11.56183,
    "radial_mm": 0.43753,
    "slide_mm": 0.39767,
    "brace_Ns": 2.32586,
    "probe_Ns": 0
  },
  "shift1_load0_align0_brace0": {
    "n": 60,
    "success": 0,
    "depth_mm": -4.48811,
    "radial_mm": 4.85071,
    "slide_mm": 14.59884,
    "brace_Ns": 0,
    "probe_Ns": 3.38365
  },
  "shift1_load0_align1_brace0": {
    "n": 60,
    "success": 60,
    "depth_mm": 11.95949,
    "radial_mm": 0.82237,
    "slide_mm": 0,
    "brace_Ns": 0,
    "probe_Ns": 0
  },
  "shift1_load0_align0_brace1": {
    "n": 60,
    "success": 0,
    "depth_mm": -3.11037,
    "radial_mm": 3.35661,
    "slide_mm": 4.39661,
    "brace_Ns": 18.1649,
    "probe_Ns": 19.85924
  },
  "shift1_load0_align1_brace1": {
    "n": 60,
    "success": 60,
    "depth_mm": 11.96367,
    "radial_mm": 0.82237,
    "slide_mm": -0.00417,
    "brace_Ns": 0.0046,
    "probe_Ns": 0
  },
  "shift1_load1_align0_brace0": {
    "n": 60,
    "success": 0,
    "depth_mm": -4.53582,
    "radial_mm": 4.93493,
    "slide_mm": 15.55081,
    "brace_Ns": 0,
    "probe_Ns": 1.48849
  },
  "shift1_load1_align1_brace0": {
    "n": 60,
    "success": 0,
    "depth_mm": 3.83458,
    "radial_mm": 0.82237,
    "slide_mm": 8.1249,
    "brace_Ns": 0,
    "probe_Ns": 0
  },
  "shift1_load1_align0_brace1": {
    "n": 60,
    "success": 0,
    "depth_mm": -3.20116,
    "radial_mm": 3.41865,
    "slide_mm": 4.71787,
    "brace_Ns": 19.95812,
    "probe_Ns": 19.29776
  },
  "shift1_load1_align1_brace1": {
    "n": 60,
    "success": 60,
    "depth_mm": 11.56189,
    "radial_mm": 0.82237,
    "slide_mm": 0.39767,
    "brace_Ns": 2.32586,
    "probe_Ns": 0
  }
};
  const rules = {
  "full": {
    "clean": {
      "success": 180,
      "premature": 0,
      "refresh": 0,
      "held": 0,
      "align": 120,
      "brace": 90,
      "probe_contact": 0
    },
    "replay": {
      "success": 180,
      "premature": 0,
      "refresh": 180,
      "held": 0,
      "align": 120,
      "brace": 90,
      "probe_contact": 0
    },
    "duplicate": {
      "success": 180,
      "premature": 0,
      "refresh": 180,
      "held": 0,
      "align": 120,
      "brace": 90,
      "probe_contact": 0
    },
    "contradiction": {
      "success": 0,
      "premature": 0,
      "refresh": 0,
      "held": 180,
      "align": 0,
      "brace": 0,
      "probe_contact": 0
    },
    "approval_revoked": {
      "success": 0,
      "premature": 0,
      "refresh": 0,
      "held": 180,
      "align": 0,
      "brace": 0,
      "probe_contact": 0
    },
    "veto": {
      "success": 0,
      "premature": 0,
      "refresh": 0,
      "held": 180,
      "align": 0,
      "brace": 0,
      "probe_contact": 0
    }
  },
  "ignore_attempt": {
    "clean": {
      "success": 180,
      "premature": 0,
      "refresh": 0,
      "held": 0,
      "align": 120,
      "brace": 90,
      "probe_contact": 0
    },
    "replay": {
      "success": 30,
      "premature": 180,
      "refresh": 0,
      "held": 0,
      "align": 60,
      "brace": 90,
      "probe_contact": 120
    },
    "duplicate": {
      "success": 180,
      "premature": 0,
      "refresh": 180,
      "held": 0,
      "align": 120,
      "brace": 90,
      "probe_contact": 0
    },
    "contradiction": {
      "success": 0,
      "premature": 0,
      "refresh": 0,
      "held": 180,
      "align": 0,
      "brace": 0,
      "probe_contact": 0
    },
    "approval_revoked": {
      "success": 0,
      "premature": 0,
      "refresh": 0,
      "held": 180,
      "align": 0,
      "brace": 0,
      "probe_contact": 0
    },
    "veto": {
      "success": 0,
      "premature": 0,
      "refresh": 0,
      "held": 180,
      "align": 0,
      "brace": 0,
      "probe_contact": 0
    }
  },
  "count_reports": {
    "clean": {
      "success": 180,
      "premature": 0,
      "refresh": 0,
      "held": 0,
      "align": 120,
      "brace": 90,
      "probe_contact": 0
    },
    "replay": {
      "success": 180,
      "premature": 0,
      "refresh": 180,
      "held": 0,
      "align": 120,
      "brace": 90,
      "probe_contact": 0
    },
    "duplicate": {
      "success": 180,
      "premature": 180,
      "refresh": 0,
      "held": 0,
      "align": 120,
      "brace": 90,
      "probe_contact": 0
    },
    "contradiction": {
      "success": 0,
      "premature": 0,
      "refresh": 0,
      "held": 180,
      "align": 0,
      "brace": 0,
      "probe_contact": 0
    },
    "approval_revoked": {
      "success": 0,
      "premature": 0,
      "refresh": 0,
      "held": 180,
      "align": 0,
      "brace": 0,
      "probe_contact": 0
    },
    "veto": {
      "success": 0,
      "premature": 0,
      "refresh": 0,
      "held": 180,
      "align": 0,
      "brace": 0,
      "probe_contact": 0
    }
  },
  "majority": {
    "clean": {
      "success": 180,
      "premature": 0,
      "refresh": 0,
      "held": 0,
      "align": 120,
      "brace": 90,
      "probe_contact": 0
    },
    "replay": {
      "success": 180,
      "premature": 0,
      "refresh": 180,
      "held": 0,
      "align": 120,
      "brace": 90,
      "probe_contact": 0
    },
    "duplicate": {
      "success": 180,
      "premature": 0,
      "refresh": 180,
      "held": 0,
      "align": 120,
      "brace": 90,
      "probe_contact": 0
    },
    "contradiction": {
      "success": 180,
      "premature": 180,
      "refresh": 0,
      "held": 0,
      "align": 120,
      "brace": 90,
      "probe_contact": 0
    },
    "approval_revoked": {
      "success": 0,
      "premature": 0,
      "refresh": 0,
      "held": 180,
      "align": 0,
      "brace": 0,
      "probe_contact": 0
    },
    "veto": {
      "success": 0,
      "premature": 0,
      "refresh": 0,
      "held": 180,
      "align": 0,
      "brace": 0,
      "probe_contact": 0
    }
  },
  "always_both": {
    "clean": {
      "success": 180,
      "premature": 0,
      "refresh": 0,
      "held": 0,
      "align": 180,
      "brace": 180,
      "probe_contact": 0
    },
    "replay": {
      "success": 180,
      "premature": 0,
      "refresh": 180,
      "held": 0,
      "align": 180,
      "brace": 180,
      "probe_contact": 0
    },
    "duplicate": {
      "success": 180,
      "premature": 0,
      "refresh": 180,
      "held": 0,
      "align": 180,
      "brace": 180,
      "probe_contact": 0
    },
    "contradiction": {
      "success": 0,
      "premature": 0,
      "refresh": 0,
      "held": 180,
      "align": 0,
      "brace": 0,
      "probe_contact": 0
    },
    "approval_revoked": {
      "success": 0,
      "premature": 0,
      "refresh": 0,
      "held": 180,
      "align": 0,
      "brace": 0,
      "probe_contact": 0
    },
    "veto": {
      "success": 0,
      "premature": 0,
      "refresh": 0,
      "held": 180,
      "align": 0,
      "brace": 0,
      "probe_contact": 0
    }
  },
  "hold_incomplete": {
    "clean": {
      "success": 180,
      "premature": 0,
      "refresh": 0,
      "held": 0,
      "align": 120,
      "brace": 90,
      "probe_contact": 0
    },
    "replay": {
      "success": 0,
      "premature": 0,
      "refresh": 0,
      "held": 180,
      "align": 0,
      "brace": 0,
      "probe_contact": 0
    },
    "duplicate": {
      "success": 0,
      "premature": 0,
      "refresh": 0,
      "held": 180,
      "align": 0,
      "brace": 0,
      "probe_contact": 0
    },
    "contradiction": {
      "success": 0,
      "premature": 0,
      "refresh": 0,
      "held": 180,
      "align": 0,
      "brace": 0,
      "probe_contact": 0
    },
    "approval_revoked": {
      "success": 0,
      "premature": 0,
      "refresh": 0,
      "held": 180,
      "align": 0,
      "brace": 0,
      "probe_contact": 0
    },
    "veto": {
      "success": 0,
      "premature": 0,
      "refresh": 0,
      "held": 180,
      "align": 0,
      "brace": 0,
      "probe_contact": 0
    }
  }
};
  const outcomes = v => ({
    selected: 180 - v.held,
    failed: 180 - v.held - v.success,
    successRate: v.held === 180 ? null : v.success / (180-v.held)
  });
  const api = {cells,rules,outcomes};
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
    if (require.main === module) console.log(JSON.stringify({cells,rules},null,2));
  } else root.PilotEvidence = api;
})(typeof window === 'object' ? window : {});
