// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "dropdown-overview",
              title: "overview",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/research/";
              },
            },{id: "dropdown-group",
              title: "group",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/group/";
              },
            },{id: "dropdown-publications",
              title: "publications",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/publications/";
              },
            },{id: "dropdown-talks",
              title: "talks",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/talks/";
              },
            },{id: "nav-teaching",
          title: "teaching",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-i-will-join-gregory-wornell-s-group-at-mit-as-a-postdoc-this-fall",
          title: 'I will join Gregory Wornell’s group at MIT as a postdoc this fall....',
          description: "",
          section: "News",},{id: "news-i-successfully-defended-my-thesis",
          title: 'I successfully defended my thesis!',
          description: "",
          section: "News",},{id: "news-i-presented-my-recent-work-on-decomposing-linear-operators-with-neural-networks-at-mltea-talk",
          title: 'I presented my recent work on decomposing linear operators with neural networks at...',
          description: "",
          section: "News",},{id: "news-i-will-present-a-poster-on-decomposing-linear-operators-with-neural-networks-at-ml4ps-workshop-neurips-2023-the-extended-abstract-can-be-found-here",
          title: 'I will present a poster on decomposing linear operators with neural networks at...',
          description: "",
          section: "News",},{id: "news-i-gave-a-talk-on-our-recent-work-neuralsvd-at-ita-workshop",
          title: 'I gave a talk on our recent work NeuralSVD at ITA workshop.',
          description: "",
          section: "News",},{id: "news-group-fairness-with-uncertainty-in-sensitive-attributes",
          title: 'Group Fairness with Uncertainty in Sensitive Attributes',
          description: "",
          section: "News",},{id: "news-gambling-based-confidence-sequences-for-bounded-random-vectors-spotlight-top-3-5-operator-svd-with-neural-networks-via-nested-low-rank-approximation-poster",
          title: 'Gambling-Based Confidence Sequences for Bounded Random Vectors (spotlight, top 3.5%) Operator SVD with...',
          description: "",
          section: "News",},{id: "news-on-confidence-sequences-for-bounded-random-processes-via-universal-gambling-strategies",
          title: 'On Confidence Sequences for Bounded Random Processes via Universal Gambling Strategies',
          description: "",
          section: "News",},{id: "news-are-uncertainty-quantification-capabilities-of-evidential-deep-learning-a-mirage",
          title: 'Are Uncertainty Quantification Capabilities of Evidential Deep Learning a Mirage?',
          description: "",
          section: "News",},{id: "news-in-this-fall-i-have-given-talks-on-neuralsvd-at-merl-kaist-kias-and-flatiron-institute",
          title: 'In this fall, I have given talks on NeuralSVD at MERL, KAIST, KIAS,...',
          description: "",
          section: "News",},{id: "news-score-of-mixture-training-training-one-step-generative-models-made-simple-icml-spotlight-top-2-6-a-unified-view-on-learning-unnormalized-distributions-via-noise-contrastive-estimation-icml-poster-improved-offline-contextual-bandits-with-second-order-bounds-betting-and-freezing-colt",
          title: 'Score-of-Mixture Training: Training One-Step Generative Models Made Simple (ICML spotlight, top 2.6%) A...',
          description: "",
          section: "News",},{id: "news-efficient-parametric-svd-of-koopman-operator-for-stochastic-dynamical-systems-revisiting-orbital-minimization-method-for-neural-operator-decomposition-i-received-a-top-reviewer-award-on-october-17-2025",
          title: 'Efficient Parametric SVD of Koopman Operator for Stochastic Dynamical Systems Revisiting Orbital Minimization...',
          description: "",
          section: "News",},{id: "news-i-gave-a-talk-on-off-policy-contextual-bandits-at-the-rl-theory-seminar-video-slides",
          title: 'I gave a talk on off-policy contextual bandits at the RL Theory Seminar:...',
          description: "",
          section: "News",},{id: "news-contrastive-predictive-coding-done-right-for-mutual-information-estimation-i-received-a-top-200-reviewer-award-on-april-14-2026",
          title: 'Contrastive Predictive Coding Done Right for Mutual Information Estimation I received a Top-200...',
          description: "",
          section: "News",},{id: "news-when-softmax-fails-at-the-top-extreme-value-corrections-for-infonce-i-received-a-gold-reviewer-award-on-may-13-2026",
          title: 'When Softmax Fails at the Top: Extreme-Value Corrections for InfoNCE I received a...',
          description: "",
          section: "News",},{id: "news-decocted-experience-improves-test-time-inference-in-llm-agents",
          title: 'Decocted Experience Improves Test-Time Inference in LLM Agents',
          description: "",
          section: "News",},{id: "news-i-joined-penn-state-as-an-assistant-professor-in-cse-and-a-faculty-co-hire-in-the-icds",
          title: 'I joined Penn State as an Assistant Professor in CSE and a faculty...',
          description: "",
          section: "News",},{id: "news-variational-monte-carlo-for-quantum-excited-states-via-nested-low-rank-approximation-beyond-clipping-signed-logarithmic-smoothing-for-policy-optimization",
          title: 'Variational Monte Carlo for Quantum Excited States via Nested Low-Rank Approximation Beyond Clipping:...',
          description: "",
          section: "News",},{id: "projects-spectral-learning",
          title: 'spectral learning',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/research/neural-spectral-methods/";
            },},{id: "projects-probabilistic-modeling-and-sampling",
          title: 'probabilistic modeling and sampling',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/research/probabilistic-modeling/";
            },},{id: "projects-uncertainty-quantification",
          title: 'uncertainty quantification',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/research/uncertainty-quantification/";
            },},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/cv_jongha.pdf", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%66%69%72%73%74%6E%61%6D%65@%70%73%75.%65%64%75", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/jongharyu", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/jongha-ryu-997ba7a7", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=5ZYeWgcAAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
