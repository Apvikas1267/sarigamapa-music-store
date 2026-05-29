// Global EmailJS configurations loaded dynamically from localStorage or default simulation placeholders
    const EMAILJS_CONFIG = {
      publicKey: localStorage.getItem("emailjs_public_key") || "Vxb6_hOZUkMF29L51",
      serviceId: localStorage.getItem("emailjs_service_id") || "service_mlob3ud",
      purchaseTemplateId: localStorage.getItem("emailjs_purchase_template_id") || "template_sr27cua",
      contactTemplateId: localStorage.getItem("emailjs_contact_template_id") || "template_rdcmtgn"
    };

    // Initialize EmailJS Script configuration
    (function(){
      if (EMAILJS_CONFIG.publicKey && EMAILJS_CONFIG.publicKey !== "YOUR_PUBLIC_KEY") {
        emailjs.init({
          publicKey: EMAILJS_CONFIG.publicKey
        });
      }
    })();

    // -------------------------------------------------------------
    // DATA DECLARATIONS: Instruments (Acoustic and Electric line)
    // -------------------------------------------------------------
    const instrumentsList = [
      // Guitars: Acoustic
      {
        id: 1,
        category: "Acoustic Guitars",
        name: "Yamaha F280 Acoustic Guitar",
        price: 8490,
        rating: 5,
        image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=600&q=80",
        shortDesc: "The legendary entry-level acoustic model, highly responsive and crafted under structural precision.",
        fullDesc: "An exclusive build designed for maximum dynamic output and low action, the F280 features a selected spruce soundtop and resilient Tonewood back and sides, granting long sustain and unmatched tonal brightness.",
        specs: {
          "Body Material": "Spruce Top with Tonewood back & sides",
          "Fretboard Wood": "Rosewood",
          "String Type": "Steel high-sustain strings",
          "Scale Length": "634 mm (25\")",
          "Finishing": "Natural Satin / Gloss hybrid"
        }
      },
      {
        id: 2,
        category: "Acoustic Guitars",
        name: "Fender FA-125 Dreadnought Acoustic",
        price: 11999,
        rating: 5,
        image: "https://images.unsplash.com/photo-1516924962500-2b4b3b99ea02?auto=format&fit=crop&w=600&q=80",
        shortDesc: "Bold dreadnought voice with classic Fender styling and dynamic spruce resonance.",
        fullDesc: "The FA-125 is a visually stunning guitar with a budget-friendly price. Quality laminate construction with a modern Fender 3+3 headstock and Viking bridge create an easy-playing instrument that sounds great.",
        specs: {
          "Body Shape": "Dreadnought profile",
          "Top Laminate": "Spruce wood configuration",
          "Neck Profile": "Fender 'Easy-to-Play' shape",
          "Bridge Type": "Viking rosewood bridge",
          "Scale Profile": "25.3\" (643 mm)"
        }
      },
      // Guitars: Electric
      {
        id: 3,
        category: "Electric Guitars",
        name: "Yamaha Pacifica 012 Electric Guitar",
        price: 16200,
        rating: 5,
        image: "https://images.unsplash.com/photo-1564186763535-ebb21ef5277f?auto=format&fit=crop&w=600&q=80",
        shortDesc: "Class-leading electric guitar with double-cutaway comfort and double single coils plus bridge humbucker.",
        fullDesc: "For more than two decades, Yamaha Pacifica series instruments have been championed for their exceptional craftsmanship and versatility. The 012 model delivers high playability, perfect for various musical genres.",
        specs: {
          "Pickups Setup": "H-S-S (Humbucker/Single/Single)",
          "Body wood": "Agathis / Alder",
          "Neck Material": "Bolt-on Maple",
          "Controls": "5-way Pickup Selector switch, Volume, Tone",
          "Tremolo Unit": "Vintage style tremolo bridge"
        }
      },
      {
        id: 4,
        category: "Electric Guitars",
        name: "Ibanez GRX40 GIO Series Electric",
        price: 15800,
        rating: 5,
        image: "https://images.unsplash.com/photo-1550985616-10810253b84d?auto=format&fit=crop&w=600&q=80",
        shortDesc: "Optimized slim neck and responsive dynamic humbucker combo for fast action and rock structures.",
        fullDesc: "A guitar doesn't have to cost a bundle to sound good. The GIO series was developed for players who want Ibanez quality in a more affordable package. Responsive resonance with stunning aesthetic finishes.",
        specs: {
          "Infinity Pickups": "Neck Single (RS), Mid Single (RS), Bridge Humbucker (R)",
          "Neck Scale": "648mm / 25.5\"",
          "Frets Model": "22 Medium sized frets",
          "Bridge Unit": "Ibanez T102 tremolo bridge",
          "Body Build": "Poplar Wood body"
        }
      },
      {
        id: 5,
        category: "Electric Guitars",
        name: "Fender Squier Bullet Stratocaster",
        price: 14990,
        rating: 5,
        image: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=600&q=80",
        shortDesc: "The classic Strat design with iconic single-coil chime and comfortable 'C'-shaped maple neck profile.",
        fullDesc: "Designed for players seeking an affordable, stylish and versatile instrument, the Bullet Stratocaster sports the classic looks and tone that made the Strat one of the most popular guitars of all time.",
        specs: {
          "Triple Pickups": "Three standard single-coil Strat Pickups",
          "Body Core": "Lightweight Poplar with gloss polyurethane lines",
          "Neck Shape": "\"C\" profile maple neck with laurel fingerboard",
          "Switch Board": "5-position blade switches",
          "Bridge Setup": "Hardtail 6-saddle bridge"
        }
      },
      // Pianos: Digital
      {
        id: 6,
        category: "Digital Pianos",
        name: "Yamaha P-45 Digital Keyboard Piano",
        price: 41500,
        rating: 5,
        image: "https://images.unsplash.com/photo-1552422535-c45813c61732?auto=format&fit=crop&w=600&q=80",
        shortDesc: "Acoustic weighted action grand feel in a portable, slim format.",
        fullDesc: "The P-45 features a Graded Hammer Standard (GHS) keyboard. The feel of the keyboard gradually changes according to the register, so that it feels heavier when playing bass parts and lighter when playing treble parts.",
        specs: {
          "Count of Keys": "88 GHS (Graded Hammer Standard) Weighted keys",
          "Sound source engine": "AMW Stereo Sampling",
          "Maximum Polyphony": "64 dynamic notes",
          "Amplification output": "6W + 6W stereo speaker system",
          "Connectors": "USB to Host, sustain jack, headphone audio output"
        }
      },
      {
        id: 7,
        category: "Digital Pianos",
        name: "Casio CDP-S110 Compact Digital Piano",
        price: 32990,
        rating: 5,
        image: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&w=600&q=80",
        shortDesc: "Ultra-compact slim body design with premium scaled hammer action keys and dynamic reverb presets.",
        fullDesc: "Casio's proprietary high-density mounting technology, with miniaturized components and a space-saving internal structure, is key to this piano's slim body. Express key variations based on tactile speed.",
        specs: {
          "Keyboard Action": "Scaled Hammer Action Keyboard II",
          "Tonal Voice Set": "10 authentic instrumental sounds",
          "Touch Response": "3 sensitivity settings / Off",
          "Mobile Connection": "Chordana Play Piano App integration",
          "Double Modes": "Duet mode, transpose, MIDI recording"
        }
      },
      {
        id: 8,
        category: "Digital Pianos",
        name: "Roland FP-10 Portable Digital Console",
        price: 48500,
        rating: 5,
        image: "https://images.unsplash.com/photo-1597075687490-8f673c6c17f6?auto=format&fit=crop&w=600&q=80",
        shortDesc: "SuperNATURAL dynamic sound engine paired with PHA-4 professional escapement hammer action.",
        fullDesc: "When inspiration strikes, take your place behind the entry-level model in Roland’s renowned FP series. The compact construct fits easily, while the rich, evocative soundscapes elevate any practice space.",
        specs: {
          "Premium Action": "PHA-4 Standard with Escapement & Ivory Feel",
          "Audio generator": "SuperNATURAL Piano sound system",
          "Inbuilt Effects": "Ambience reflection, modulation depth adjusters",
          "Connectivity": "Bluetooth MIDI and USB support",
          "Max voices list": "96 Polyphony notes"
        }
      },
      // Pianos: Keyboards
      {
        id: 9,
        category: "Keyboards",
        name: "Yamaha PSR-E373 Touch-sensitive Portable",
        price: 14500,
        rating: 5,
        image: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?auto=format&fit=crop&w=600&q=80",
        shortDesc: "Touch-sensitive keyboard with premium audio LSI generator and 622 diverse voices.",
        fullDesc: "The PSR-E373 is an ideal starter keyboard for aspiring students. It is equipped with touch-sensitive keys and an all-new LSI tone generator that delivers an amazing array of high-quality Voices.",
        specs: {
          "Keyboard layout": "61 Touch-sensitive organ scale keys",
          "Voice Collection": "622 voices, dynamic vocal DSP, 205 Styles",
          "Learning modules": "Keys to Success lesson guides built-in",
          "Smart cords": "Standard and Smart chord formats",
          "Interface line": "USB to Host, Aux Input"
        }
      },
      {
        id: 10,
        category: "Keyboards",
        name: "Casio CT-S300 Casiotone Portable Combo",
        price: 9990,
        rating: 5,
        image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=600&q=80",
        shortDesc: "Ultra-slim Casiotone with convenient hand grip line, tactile velocity keys, and dance music mode.",
        fullDesc: "Make music anywhere with the CT-S300 Casiotone. An intuitive interface with simple panels makes setting changes painless, while the battery operation ensures you can compose melody on the go.",
        specs: {
          "Design Style": "61 Piano Style touch-sensitive keys with handle slot",
          "Instrument Library": "400 Tones, 77 smart rhythms, 12 Dance patterns",
          "Dance music mode": "One-touch EDM patterns and transition FX",
          "Pitch Wheel": "Analog Pitch-bend dial wheel",
          "Double Power": "9.5V Power Adapter or 6 AA alkaline cells"
        }
      },
      // Synthesizers
      {
        id: 11,
        category: "Synthesizers",
        name: "Arturia MicroFreak Hybrid Synthesizer",
        price: 31200,
        rating: 5,
        image: "https://images.unsplash.com/photo-1618609378039-b572f04719e6?auto=format&fit=crop&w=600&q=80",
        shortDesc: "Experimental hybrid synthesizer with digital oscillator, analog filter, and a polyphonic aftertouch key plate.",
        fullDesc: "Arturia MicroFreak is a singular desktop instrument that blends wavetable and digital oscillators with analog filters. The unique velvet touch plate keys respond perfectly to finger warmth and surface area.",
        specs: {
          "Synth Engine": "Digital multi-mode engine with Analog Filter feedback",
          "Touch Panel": "25-key touch plate with expressive pressure poly-aftertouch",
          "Arpeggiator / Sequencer": "Spice & Dice randomizers with 64-step sequences",
          "Modulation Block": "5x7 interactive modulation routing matrix panel",
          "Ports configuration": "CV / Gate / Mod outputs, MIDI, Clock, USB output"
        }
      },
      // Electronic Drum Kits
      {
        id: 12,
        category: "Electronic Drum Kits",
        name: "Roland TD-02K Compact V-Drums Set",
        price: 36700,
        rating: 5,
        image: "https://images.unsplash.com/photo-1543443374-b6fe10a6ab7b?auto=format&fit=crop&w=600&q=80",
        shortDesc: "World-class V-Drums percussion response in a compact, quiet double-pedal training setup.",
        fullDesc: "The TD-02 series brings you the world’s finest entry-level electronic drumming experience at an affordable price. Supported by decades of V-Drums innovation, these compact kits inspire daily expressive practice.",
        specs: {
          "Drum Pads Board": "4 Mesh-ready Snare & Tom triggers, 3 Cymbal pads",
          "Module System": "TD-02 standard module with 16 premier custom drum kits",
          "Coach Features": "5 interactive timing coach drills, metronome click",
          "Beaterless Pedals": "High-absorption noise reducing silent foot pedals",
          "Audio output": "Stereo headphone / master out mix, USB MIDI"
        }
      },
      // Audio Equipment
      {
        id: 13,
        category: "Audio Equipment",
        name: "Focusrite Scarlett Solo Studio 4th Gen",
        price: 21800,
        rating: 5,
        image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=600&q=80",
        shortDesc: "High-resolution 24-bit/192kHz USB audio interface with signature Air studio console simulation.",
        fullDesc: "The ultimate studio toolkit for singer-songwriters. Features a pristine studio condenser microphone, high-impedance instrument DI, custom studio monitoring headphones, and our updated converter chipsets.",
        specs: {
          "Preamps count": "1 Scarlett Studio ultra-low noise microphone pre-amplifier",
          "Vocal Air Mode": "Analog Air EQ boost for sparkling presence",
          "Dynamic range": "120dB studio converter capability",
          "Bundle items": "CM25 MkIII condenser microphone, SH-450 studio headphones",
          "Included suite": "Ableton Live Lite, Pro Tools Artists pack, custom plugins"
        }
      },
      // Speakers
      {
        id: 14,
        category: "Speakers",
        name: "Marshall Woburn III Bluetooth Speaker",
        price: 59999,
        rating: 5,
        image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=600&q=80",
        shortDesc: "Emanates vintage stage presence with room-shaking high-fidelity three-way speaker driver design.",
        fullDesc: "Re-engineered with a new three-way driver system, Woburn III delivers a wider soundstage and pristine vocal clarity. Imbued with iconic Marshall scripting, gold trim piping, and heavy-duty brass switch toggles.",
        specs: {
          "Amplification Build": "90W Class D Woofer + two 15W Mids + two 15W Tweeters",
          "Control Knobs": "Analog Bass, Treble, Volume controls, retro brass toggle",
          "Cabinet Style": "Vintage leatherette shell casing with mesh front grille",
          "Inputs Board": "Bluetooth 5.2, 3.5mm Aux, RCA stereo jacks, HDMI ARC",
          "Power system": "AC input 100-240V, 50-60Hz wired"
        }
      },
      // Headphones
      {
        id: 15,
        category: "Headphones",
        name: "Audio-Technica ATH-M50x Headphones",
        price: 13500,
        rating: 5,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
        shortDesc: "Global industry-standard professional monitor headphones with closed-back acoustic isolation.",
        fullDesc: "Critically acclaimed sonic performance praised by top audio engineers and pro audio reviewers. Propelled by proprietary 45 mm large-aperture drivers with rare earth magnets for exceptional audio accuracy across extended range.",
        specs: {
          "Driver Diameter": "45 mm Neodymium voice coils",
          "Frequency Band": "15 Hz - 28 kHz flat monitoring spectrum",
          "Maximum Input": "1,600 mW at 1 kHz studio load",
          "Earcups Rotation": "90-degree swiveling earcups for easy one-ear monitoring",
          "Cables Included": "3 detachable cables (coiled, straight, short straight)"
        }
      },
      // Home Audio Systems
      {
        id: 16,
        category: "Home Audio Systems",
        name: "Sony HT-S40R 5.1ch Home Theatre",
        price: 24990,
        rating: 5,
        image: "https://images.unsplash.com/photo-154545330-15c5466879e1?auto=format&fit=crop&w=600&q=80",
        shortDesc: "True 5.1 channel surround sound featuring wireless rear speaker console, subwoofer and sleek bar speaker.",
        fullDesc: "Bring cinematic audio to your living room. A 600W total power output helps bring every music concert and movie track to life, while real rear speaker driver components provide immersive spatial placement.",
        specs: {
          "Power output": "600W RMS high-impact audio output",
          "Surround Channels": "True 5.1ch system with discrete back wireless receiver",
          "Subwoofer Setup": "Tall-boy wired active subwoofer",
          "Audio technologies": "Dolby Digital dynamic theater decoding",
          "Inputs block": "HDMI ARC, Optical input, Analog input, USB, Bluetooth"
        }
      }
    ];
    const _old_unused_list_dummy = [
      {
        id: 1,
        category: "String",
        name: "Classic Spruce Violin",
        price: 15500,
        rating: 5,
        image: "https://images.unsplash.com/photo-1573871664313-64157fd9f9f0?auto=format&fit=crop&w=600&q=80",
        shortDesc: "Classic spruce-top violin with robust resonant response.",
        fullDesc: "Crafted from hand-selected aged maple back and flawless spruce soundboards, this concert-worthy violin delivers crystalline highs, deep velvety lows, and responsive playability, ensuring premium performance feedback.",
        specs: {
          "Scale Dimensions": "4/4 Full Orchestral Size",
          "Wood Selection": "Fine Spruce top & Maple back",
          "Bow Build": "Resilient Mongolian Horsehair",
          "Tone adjusters": "4 Built-in Fine-tuners",
          "Package Included": "Insulated hard case, rosin cake, extra bow strings"
        }
      },
      {
        id: 2,
        category: "Keys",
        name: "Grand Digital Piano",
        price: 145000,
        rating: 5,
        image: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?auto=format&fit=crop&w=600&q=80",
        shortDesc: "Fully-weighted 88 hammer action key bed for authentic feel.",
        fullDesc: "Replicate standard acoustic concert grands under your fingers. Equipped with advanced optical hammer action sensors and multi-layer sample sound reproduction to deliver authentic acoustic velocity response.",
        specs: {
          "Standard Octaves": "88 Keys Fully Weight-scaled",
          "Voice Sounds": "24 High-res presets (Grands, Harps, Organs)",
          "Connectors": "USB Type-B MIDI, Dual 1/4\" audio out",
          "Sound Polyphony": "192-note standard polyphony",
          "Aesthetic Cabinet": "Earthy dark rosewood console"
        }
      },
      {
        id: 3,
        category: "Percussion",
        name: "Padauk Wooden Xylophone",
        price: 8200,
        rating: 4,
        image: "https://images.unsplash.com/photo-1626442657754-006f1fd2cb58?auto=format&fit=crop&w=600&q=80",
        shortDesc: "Handcrafted high-frequency resonator mallet percussion.",
        fullDesc: "Designed with meticulously dried African Padauk wooden sound bars for pristine acoustic resonance. Fitted on custom adjustable metal frames for precise stage tuning.",
        specs: {
          "Active Range": "3 Complete Octaves (C5 – C8)",
          "Bar Tone panels": "Seasoned African Padauk wood panels",
          "Chassis frame": "Foldable anodized rustproof metal",
          "Mallets bundled": "Pair of medium solid wood mallets",
          "Acoustic tuning": "Concert Standard A=442Hz"
        }
      },
      {
        id: 4,
        category: "String",
        name: "Electric-Acoustic Guitar",
        price: 12999,
        rating: 5,
        image: "https://images.unsplash.com/photo-1550985616-10810253b84d?auto=format&fit=crop&w=600&q=80",
        shortDesc: "Polished mahogany dreadnought body with custom pre-amp.",
        fullDesc: "Comfort meets high-fidelity amplify output. The dreadnought cutaway body allows clean fingerboard fret access, while the integrated pre-amp system offers active treble control & live LCD tuning adjustments.",
        specs: {
          "Scale profile": "6-string dreadnought cutaway design",
          "Fretboard overlay": "Premium rosewood smooth gloss",
          "Pre-amp hardware": "Integrated active 3-Band EQ system",
          "Built-in tuner": "High resolution LCD screen display",
          "Strings equipped": "Steel core coated phosphor bronze strings"
        }
      },
      {
        id: 5,
        category: "Wind",
        name: "Concert Silver Flute",
        price: 5400,
        rating: 4,
        image: "https://images.unsplash.com/photo-1615114124231-9e4512bc0f51?auto=format&fit=crop&w=600&q=80",
        shortDesc: "Silver-plated closed 16-hole flute with offset-G keys.",
        fullDesc: "This concert flute is engineered with a quick offset-G key layouts, perfectly split-E mechanism, and double skin pads. Delivers highly responsive, clean projection over student and professional passages.",
        specs: {
          "Tonal Scale": "Key of C Soprano",
          "Base plating": "Nickel Silver (Mirror finish plating)",
          "Key Action": "Closed 16 holes with offset-G key set",
          "Joint tube": "Tapered premium head joint setup",
          "Carry Case": "Contoured plush velvet lined travel case"
        }
      },
      {
        id: 6,
        category: "Wind",
        name: "Classic Diatonic Harmonica",
        price: 1800,
        rating: 4,
        image: "https://images.unsplash.com/photo-1611001716885-b3402558a62b?auto=format&fit=crop&w=600&q=80",
        shortDesc: "10-hole rich harmonica with phosphor bronze reeds.",
        fullDesc: "Ideal for bluegrass, authentic country, blues and pop solos. Highly airtight design guarantees seamless wind flow efficiency, with a warm resonant comb crafted to withstand moist shifts without cracking.",
        specs: {
          "Base Scale Key": "Standard Key of C",
          "Reed material": "Sensitive Phosphor Bronze reeds",
          "Total holes": "10 distinct chromatic blow scale holes",
          "Comb Build": "Moisture-dense black ABS resin comb, stainless steel cover plates",
          "Extra additions": "Microfiber wipe pad, key-labeled case"
        }
      },
      {
        id: 7,
        category: "Percussion",
        name: "Stage Acoustic Drum Set",
        price: 45000,
        rating: 5,
        image: "https://images.unsplash.com/photo-1543443374-b6fe10a6ab7b?auto=format&fit=crop&w=600&q=80",
        shortDesc: "Pro 5-piece acoustic drum set with premium cymbals.",
        fullDesc: "Constructed with robust poplar-ply shells, heavy duty double-braced tripods, and premium brass alloy crash systems. Perfect for recording drums, high volume stage gigging, and session exercises.",
        specs: {
          "Shell wood structure": "9-ply seasoned cross-grain Poplar",
          "Layout configuration": "Bass, Floor Tom, Snare, Dual mounted Rack Toms",
          "Cymbal Alloys": "14\" Hi-Hats, 16\" Crash, 20\" polished ride",
          "Trigger control": "Weighted chain drive bass pedal system",
          "Bundle packs": "Memory hardware lock stands, drum key, birch drumsticks"
        }
      },
      {
        id: 8,
        category: "Wind",
        name: "Brass Intermediate Bb Trumpet",
        price: 22500,
        rating: 5,
        image: "https://images.unsplash.com/photo-1573006939324-641d31296356?auto=format&fit=crop&w=600&q=80",
        shortDesc: "Highly responsive stainless valves with lacquer brass bell.",
        fullDesc: "Features superb pitch focus, monel piston valves, and a balanced weight structure for comfortable hold. Beautiful brass lacquer plating projects bright, room-filling sound tones.",
        specs: {
          "Primary Tuning": "B-flat Key Bb class",
          "Leadpipe material": "Gold brass lacquer plating bell",
          "Piston mechanism": "3 Monel alloy steel valves",
          "Bore gauge": "0.459\" Medium-Large",
          "Mouthpiece setup": "Pre-packaged silver 7C mouthpiece"
        }
      },
      {
        id: 9,
        category: "Keys",
        name: "Arranger Synthesizer Keyboard",
        price: 18500,
        rating: 5,
        image: "https://images.unsplash.com/photo-1598653222000-6b7b7a552625?auto=format&fit=crop&w=600&q=80",
        shortDesc: "61 touch-sensitive keys with live accompaniment tracks.",
        fullDesc: "An acoustic engine with extensive sound configurations. Features onboard digital effects, MIDI connectivity, dynamic lesson courses, and quick USB recording tools.",
        specs: {
          "Keyboard keys": "61 Touch-sensitive ivory feel keys",
          "Sound Library": "400 premium instrumental sounds, 130 accompaniments",
          "Controls Board": "Backlit digital LCD panel with quick category knobs",
          "Speakers system": "Dual 12cm high-fidelity stereo drivers",
          "Power backup": "9V DC adapter or 6 standard AA batteries"
        }
      },
      {
        id: 10,
        category: "String",
        name: "Vintage Soprano Ukulele",
        price: 3800,
        rating: 4,
        image: "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=600&q=80",
        shortDesc: "Concert-scale mahogany uke with premium Aquila strings.",
        fullDesc: "This warm-sounding 23-inch concert model brings classic uke sounds easily. Features Aquila Nylgut strings, authentic bone nuts, and vintage-style gears for impeccable tuning stability and melodic brightness.",
        specs: {
          "Scale profile": "23-inch Concert size scale",
          "Body Wood selection": "Satin finish selected mahogany laminate",
          "Strings equipped": "Italian Aquila high-tension nylon",
          "Fret bars": "18 durable nickel silver frets",
          "Machine gear pegs": "Open-back vintage chrome machine heads"
        }
      }
    ];

    // -------------------------------------------------------------
    // DATA DECLARATIONS: Masterpiece Music Albums
    // -------------------------------------------------------------
    const albumsList = [
      {
        id: 1,
        name: "Neon Symphony",
        artist: "DJ Aura",
        image: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: 2,
        name: "Ethereal Echoes",
        artist: "Luna Smith",
        image: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: 3,
        name: "Concertos in C-Minor",
        artist: "Philharmonic Guild",
        image: "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: 4,
        name: "Midnight Overdrive",
        artist: "The Red Riots",
        image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=400&q=80"
      }
    ];

    // -------------------------------------------------------------
    // DATA DECLARATIONS: Customer Reviews Slider
    // -------------------------------------------------------------
    const reviewsList = [
      {
        name: "Aanya Sharma",
        review: "The spruce violin wood is deeply sweet, beautifully finished copy. Delivery was super lightning speed, perfectly double packed. Strongly recommend MUSIC STORE!",
        rating: 5,
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
      },
      {
        name: "Rohan Das",
        review: "This classic maple hollow mahogany electric-acoustic guitar is extremely gorgeous. The built-in EQ is clean, standard low setup action right out of box.",
        rating: 5,
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
      },
      {
        name: "Sneha Nair",
        review: "Absolutely pristine silver concert flute. Intonations are stable, key action feels professional. Highly cooperative premium support team at showrooms.",
        rating: 5,
        avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80"
      }
    ];

    // -------------------------------------------------------------
    // STATE MANAGERS & SECTOR CONTROLS
    // -------------------------------------------------------------
    let currentReviewSlide = 0;
    let selectedBuyInstrument = null;
    let selectedBuyQuantity = 1;

    // -------------------------------------------------------------
    // APPLICATION INITIALIZATION RUNS
    // -------------------------------------------------------------
    window.addEventListener("DOMContentLoaded", () => {
      // 1. Incept Background rising notes particles loop
      initAestheticNoteParticles();
      
      // 2. Render all Instruments dynamic grid
      renderCatalogGrid(instrumentsList);
      
      // 2b. Restore and display the active shopping cart badge numbers
      if (typeof updateCartUI === "function") {
        updateCartUI();
      }

      // 3. Render all Albums dynamic grid
      renderAlbumsGrid();

      // 4. Render sliding testimonials carousel blocks
      renderTestimonialsSlider();

      // 5. Incept the sale urgency Count-down timer
      initSaleCountdown();

      // 6. Bind floating scroll listener
      window.addEventListener("scroll", handleWindowScrolling);
    });

    // -------------------------------------------------------------
    // 1. FLOATING NOTES GENERATOR
    // -------------------------------------------------------------
    function initAestheticNoteParticles() {
      const container = document.getElementById("notes-container");
      const iconClasses = [
        "fa-solid fa-music",
        "fa-solid fa-guitar",
        "fa-solid fa-drum",
        "fa-solid fa-circle-play"
      ];
      setInterval(() => {
        const leaf = document.createElement("div");
        leaf.className = `note-particle text-brand-orange/15 hover:text-brand-orange/40 transition-colors duration-300`;
        const sizeVal = Math.floor(Math.random() * 20) + 15; // 15px to 35px
        leaf.style.fontSize = `${sizeVal}px`;
        leaf.style.left = `${Math.random() * 100}vw`;
        
        // Random note icon
        const iconIdx = Math.floor(Math.random() * iconClasses.length);
        leaf.innerHTML = `<i class="${iconClasses[iconIdx]}"></i>`;
        
        // Match random duration animation
        const animDur = Math.random() * 5 + 4; // 4s to 9s
        leaf.style.animationDuration = `${animDur}s`;
        
        container.appendChild(leaf);
        setTimeout(() => {
          leaf.remove();
        }, animDur * 1000);
      }, 900);
    }

    // -------------------------------------------------------------
    // 2. INSTRUMENTS CATALOG RENDER ENGINE
    // -------------------------------------------------------------
    function renderCatalogGrid(list) {
      const parent = document.getElementById("instruments-container");
      parent.innerHTML = "";
      
      if (list.length === 0) {
        parent.innerHTML = `
          <div class="col-span-full py-12 text-center text-zinc-500 font-sans space-y-2">
            <i class="fa-solid fa-magnifying-glass text-3xl text-zinc-300"></i>
            <p>No instruments match this exact crafting filter segment.</p>
          </div>
        `;
        return;
      }

      list.forEach((inst) => {
        const stars = Array(5).fill("").map((_, i) => {
          return i < inst.rating 
            ? `<i class="fa-solid fa-star text-amber-400"></i>` 
            : `<i class="fa-regular fa-star text-zinc-300"></i>`;
        }).join("");

        const formattedPrice = new Intl.NumberFormat('en-IN', {
          style: 'currency',
          currency: 'INR',
          maximumFractionDigits: 0
        }).format(inst.price);

        const card = document.createElement("div");
        card.id = `inst-card-${inst.id}`;
        card.className = "bg-brand-cream border border-brand-beige rounded-xl overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-1 transform transition-all duration-300 flex flex-col group";
        
        card.innerHTML = `
          <!-- Image frame -->
          <div class="relative h-56 overflow-hidden bg-brand-custard">
            <img src="${inst.image}" alt="${inst.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerpolicy="no-referrer">
            <span class="absolute top-4 left-4 bg-brand-cream/95 text-brand-orange border border-brand-beige text-[9px] font-bold tracking-[0.2em] px-3 py-1.5 rounded-sm uppercase shadow-sm">
              <i class="fa-solid fa-tuning-fork text-brand-orange mr-1"></i> ${inst.category}
            </span>
          </div>

          <!-- Card Body content -->
          <div class="p-6 flex-1 flex flex-col justify-between space-y-4">
            <div class="space-y-2">
              <div class="flex items-center gap-1.5 text-[10px] text-zinc-400">
                <div class="flex gap-0.5 text-amber-500">${stars}</div>
                <span class="font-mono text-zinc-500 tracking-wider">(${inst.rating}.0)</span>
              </div>
              <h3 class="font-serif font-light text-xl text-brand-charcoal group-hover:text-brand-orange transition-colors duration-200">${inst.name}</h3>
              <p class="text-xs text-zinc-500 font-light leading-relaxed line-clamp-2">${inst.shortDesc}</p>
            </div>

            <!-- Price and primary buttons -->
            <div class="space-y-3 pt-3 border-t border-brand-beige">
              <div class="flex items-center justify-between">
                <span class="text-[9px] text-brand-olive uppercase tracking-[0.2em] font-bold">Offer Price</span>
                <span class="text-lg font-semibold font-serif text-brand-charcoal">${formattedPrice}</span>
              </div>

              <!-- Button split -->
              <div class="space-y-2 pt-1">
                <div class="grid grid-cols-2 gap-2 text-[10px] font-bold uppercase tracking-widest">
                  <button onclick="triggerViewDetails(${inst.id})" class="bg-transparent hover:bg-brand-custard text-brand-olive py-2.5 rounded border border-brand-beige transition-all active:scale-95 focus:outline-none cursor-pointer flex items-center justify-center gap-1">
                    <i class="fa-solid fa-circle-info text-[9px]"></i> Specs
                  </button>
                  <button onclick="triggerOrderPopup(${inst.id})" class="bg-brand-olive hover:bg-brand-oliveHover text-white py-2.5 rounded shadow-sm transition-all active:scale-95 focus:outline-none cursor-pointer flex items-center justify-center gap-1">
                    <i class="fa-solid fa-bolt text-[9px]"></i> Buy Now
                  </button>
                </div>
                <button onclick="addToCart(${inst.id})" class="w-full bg-brand-orange hover:bg-brand-orangeHover text-white py-2.5 rounded text-[10px] font-bold uppercase tracking-widest transition-all active:scale-95 focus:outline-none cursor-pointer flex items-center justify-center gap-1.5 shadow-sm shadow-brand-orange/10">
                  <i class="fa-solid fa-cart-shopping text-[9px]"></i> Add to Cart
                </button>
              </div>
            </div>
          </div>
        `;
        parent.appendChild(card);
      });
    }

    // Interactive filter tags
    function filterCatalog(category) {
      // Toggle button highlights
      document.querySelectorAll(".catalog-filter-btn").forEach(btn => {
        btn.classList.remove("bg-brand-olive", "text-white");
        btn.classList.add("bg-transparent", "text-brand-olive");
      });
      const elementId = "filter-" + category.replace(/\s+/g, "-");
      const activeBtn = document.getElementById(elementId);
      if (activeBtn) {
        activeBtn.classList.remove("bg-transparent", "text-brand-olive");
        activeBtn.classList.add("bg-brand-olive", "text-white");
      }

      if (category === "all") {
        renderCatalogGrid(instrumentsList);
      } else {
        const filtered = instrumentsList.filter(inst => inst.category === category);
        renderCatalogGrid(filtered);
      }
    }

    // -------------------------------------------------------------
    // 3. ALBUMS SECTION ENGINE
    // -------------------------------------------------------------
    function renderAlbumsGrid() {
      const parent = document.getElementById("albums-container");
      parent.innerHTML = "";
      
      albumsList.forEach(alb => {
        const card = document.createElement("div");
        card.className = "bg-white border border-brand-beige/50 p-4 rounded-2xl shadow-sm hover:shadow-lg transition-all text-center flex flex-col group relative overflow-hidden";
        
        card.innerHTML = `
          <!-- CD Cover image container -->
          <div class="relative aspect-square rounded-xl overflow-hidden mb-4 bg-neutral-100 group-hover:rotate-3 group-hover:scale-102 transition-transform duration-300">
            <img src="${alb.image}" alt="${alb.name}" class="w-full h-full object-cover" referrerpolicy="no-referrer">
            <!-- Glass Overlay with Play Button Trigger -->
            <div class="absolute inset-0 bg-black/45 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <button onclick="triggerPlaySample('${alb.name}', '${alb.artist}')" class="w-12 h-12 rounded-full bg-brand-orange text-white flex items-center justify-center hover:scale-110 active:scale-90 shadow-lg transform transition-transform focus:outline-none" aria-label="Play sample">
                <i class="fa-solid fa-play text-base text-white ml-0.5"></i>
              </button>
            </div>
          </div>

          <!-- Album identity -->
          <div class="space-y-1">
            <h4 class="font-display font-semibold text-sm text-brand-charcoal truncate">${alb.name}</h4>
            <span class="text-xs text-zinc-400 font-medium block truncate">${alb.artist}</span>
          </div>
        `;
        parent.appendChild(card);
      });
    }

    // Trigger Play Music message toast
    function triggerPlaySample(name, artist) {
      showNoticeToast(
        "fa-solid fa-compact-disc",
        "Acoustic Audio Demo active",
        `Streaming 30s sample passage from <strong>${name}</strong> by ${artist}...`
      );
    }

    // -------------------------------------------------------------
    // 4. TESTIMONIAL CAROUSEL ENGINE
    // -------------------------------------------------------------
    function renderTestimonialsSlider() {
      const container = document.getElementById("review-container");
      const dotsContainer = document.getElementById("review-pagination-dots");
      container.innerHTML = "";
      dotsContainer.innerHTML = "";

      reviewsList.forEach((rev, idx) => {
        // Create Dots
        const dot = document.createElement("button");
        dot.className = `w-2 h-2 rounded-full transition-all duration-300 ${idx === 0 ? 'bg-brand-orange w-4' : 'bg-zinc-300'}`;
        dot.onclick = () => jumpToReview(idx);
        dot.id = `review-dot-${idx}`;
        dotsContainer.appendChild(dot);

        // Build star element elements
        const reviewerStars = Array(5).fill("").map((_, i) => {
          return i < rev.rating 
            ? `<i class="fa-solid fa-star text-amber-400"></i>` 
            : `<i class="fa-regular fa-star text-zinc-200"></i>`;
        }).join("");

        // Slide wrapper card
        const slide = document.createElement("div");
        slide.className = "w-full shrink-0 flex flex-col items-center text-center space-y-6 px-4 md:px-12 select-none";
        slide.innerHTML = `
          <!-- Quote icon -->
          <span class="text-4xl text-brand-orange/20"><i class="fa-solid fa-quote-left"></i></span>
          
          <p class="text-sm md:text-base text-zinc-600 font-sans italic max-w-2xl leading-relaxed">
            "${rev.review}"
          </p>

          <div class="space-y-2">
            <!-- Reviewer avatar -->
            <div class="w-12 h-12 rounded-full border border-brand-orange/20 overflow-hidden mx-auto shadow-sm">
              <img src="${rev.avatar}" alt="${rev.name}" class="w-full h-full object-cover" referrerpolicy="no-referrer">
            </div>
            <!-- Name and details -->
            <h5 class="font-display font-semibold text-brand-charcoal text-sm leading-tight">${rev.name}</h5>
            <div class="flex items-center justify-center gap-0.5 text-xs">${reviewerStars}</div>
            <span class="block text-[10px] text-zinc-400 font-mono tracking-widest leading-none">VERIFIED BUYER</span>
          </div>
        `;
        container.appendChild(slide);
      });
      
      // Auto Play Slider Loop every 6 seconds
      setInterval(() => {
        nextReview();
      }, 6000);
    }

    function updateSliderPosition() {
      const track = document.getElementById("review-container");
      track.style.transform = `translateX(-${currentReviewSlide * 100}%)`;
      
      // Update Dots indicators
      document.querySelectorAll("[id^='review-dot-']").forEach((dot, idx) => {
        if (idx === currentReviewSlide) {
          dot.classList.add("bg-brand-orange", "w-4");
          dot.classList.remove("bg-zinc-300");
        } else {
          dot.classList.remove("bg-brand-orange", "w-4");
          dot.classList.add("bg-zinc-300");
        }
      });
    }

    function nextReview() {
      currentReviewSlide = (currentReviewSlide + 1) % reviewsList.length;
      updateSliderPosition();
    }

    function prevReview() {
      currentReviewSlide = (currentReviewSlide - 1 + reviewsList.length) % reviewsList.length;
      updateSliderPosition();
    }

    function jumpToReview(idx) {
      currentReviewSlide = idx;
      updateSliderPosition();
    }

    // -------------------------------------------------------------
    // 5. HI-FI LIVE COUNTDOWN TIMER
    // -------------------------------------------------------------
    function initSaleCountdown() {
      const countdown = document.getElementById("countdown");
      
      // Set to countdown 24 hours from original load
      const targetTime = Date.now() + (24 * 60 * 60 * 1000);

      function updateClock() {
        const remaining = targetTime - Date.now();
        if (remaining <= 0) {
          countdown.innerText = "00:00:00:000";
          return;
        }

        const hrs = Math.floor(remaining / (3600 * 1000));
        const mins = Math.floor((remaining % (3600 * 1000)) / (60 * 1000));
        const secs = Math.floor((remaining % (60 * 1000)) / 1000);
        const ms = Math.floor(remaining % 1000);

        const pad = (num, len = 2) => String(num).padStart(len, '0');
        countdown.innerText = `${pad(hrs)}:${pad(mins)}:${pad(secs)}:${pad(ms, 3)}`;
      }

      setInterval(updateClock, 41); // Roughly 24 frames/sec to animate millisecond tick
    }

    // -------------------------------------------------------------
    // 6. DETAILED VIEW SPECIFICATION MODAL TRIGGER
    // -------------------------------------------------------------
    function triggerViewDetails(id) {
      const inst = instrumentsList.find(i => i.id === id);
      if (!inst) return;

      document.getElementById("modal-inst-image").src = inst.image;
      document.getElementById("modal-inst-name").innerText = inst.name;
      document.getElementById("modal-inst-desc").innerText = inst.fullDesc;
      
      const formattedPrice = new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
      }).format(inst.price);
      document.getElementById("modal-inst-price").innerText = formattedPrice;

      // Stars
      const ratingStars = Array(5).fill("").map((_, i) => {
        return i < inst.rating 
          ? `<i class="fa-solid fa-star text-amber-400"></i>` 
          : `<i class="fa-regular fa-star text-zinc-300"></i>`;
      }).join("") + `<span class="text-zinc-500 font-mono ml-1">(${inst.rating}.0 Rating)</span>`;
      document.getElementById("modal-inst-rating").innerHTML = ratingStars;

      // Inject details specifications list
      const specsGrid = document.getElementById("modal-inst-specs");
      specsGrid.innerHTML = "";
      for (const [key, val] of Object.entries(inst.specs)) {
        const pair = document.createElement("div");
        pair.className = "p-2 bg-[#F9F6F0] rounded border border-brand-beige/30";
        pair.innerHTML = `<strong class="block text-zinc-500 text-[9px] uppercase tracking-wider">${key}</strong> <span class="text-zinc-700 mt-0.5 block">${val}</span>`;
        specsGrid.appendChild(pair);
      }

      // Bind button direct action
      const buyBtn = document.getElementById("modal-buy-now-btn");
      buyBtn.onclick = () => {
        closeDetailsModal();
        triggerOrderPopup(inst.id);
      };

      // Open screen modal
      const modal = document.getElementById("details-modal");
      modal.classList.remove("opacity-0", "pointer-events-none");
    }

    function closeDetailsModal() {
      const modal = document.getElementById("details-modal");
      modal.classList.add("opacity-0", "pointer-events-none");
    }

    // -------------------------------------------------------------
    // 7. ORDER PURCHASE SLATE DIALOG
    // -------------------------------------------------------------
    function triggerOrderPopup(id) {
      const inst = instrumentsList.find(i => i.id === id);
      if (!inst) return;

      selectedBuyInstrument = inst;
      selectedBuyQuantity = 1;
      document.getElementById("buy-quantity").value = 1;

      document.getElementById("buy-inst-name").innerText = inst.name;
      
      const formattedPrice = new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
      }).format(inst.price);
      document.getElementById("buy-inst-unit").innerText = formattedPrice;

      // Launch Pricing calculation
      recalculatePurchaseTiers();

      const modal = document.getElementById("purchase-modal");
      modal.classList.remove("opacity-0", "pointer-events-none");
    }

    function closePurchaseModal() {
      const modal = document.getElementById("purchase-modal");
      modal.classList.add("opacity-0", "pointer-events-none");
      selectedBuyInstrument = null;
      isCartCheckoutMode = false;
      document.getElementById("checkout-items-summary").classList.add("hidden");
      document.getElementById("buy-qty-row").classList.remove("hidden");
    }

    // -------------------------------------------------------------
    // SHOPPING CART STATE & LOGIC ENGINE
    // -------------------------------------------------------------
    let isCartCheckoutMode = false;

    function getStoredCart() {
      try {
        const stored = localStorage.getItem("music_store_cart_data");
        return stored ? JSON.parse(stored) : [];
      } catch (e) {
        return [];
      }
    }

    function saveCart(cart) {
      localStorage.setItem("music_store_cart_data", JSON.stringify(cart));
      updateCartUI();
    }

    function toggleCartDrawer(open) {
      const drawer = document.getElementById("cart-drawer");
      const overlay = document.getElementById("cart-overlay");
      if (open) {
        drawer.classList.remove("translate-x-full");
        overlay.classList.remove("opacity-0", "pointer-events-none");
        renderCartItems();
      } else {
        drawer.classList.add("translate-x-full");
        overlay.classList.add("opacity-0", "pointer-events-none");
      }
    }

    function addToCart(instId) {
      const inst = instrumentsList.find(i => i.id === instId);
      if (!inst) return;

      let cart = getStoredCart();
      const existing = cart.find(item => item.id === instId);
      if (existing) {
        existing.quantity += 1;
      } else {
        cart.push({ id: instId, quantity: 1 });
      }

      saveCart(cart);
      showNoticeToast(
        "fa-solid fa-cart-arrow-down",
        "Instrument Added",
        `<strong>${inst.name}</strong> was carefully placed in your shopping cart.`
      );
      
      toggleCartDrawer(true);
    }

    function changeCartItemQty(instId, delta) {
      let cart = getStoredCart();
      const idx = cart.findIndex(item => item.id === instId);
      if (idx !== -1) {
        cart[idx].quantity += delta;
        if (cart[idx].quantity <= 0) {
          cart.splice(idx, 1);
        }
        saveCart(cart);
        renderCartItems();
      }
    }

    function deleteCartItem(instId) {
      let cart = getStoredCart();
      cart = cart.filter(item => item.id !== instId);
      saveCart(cart);
      renderCartItems();
      showNoticeToast("fa-solid fa-trash", "Removed Item", "The instrument was taken out of your cart.");
    }

    function updateCartUI() {
      const cart = getStoredCart();
      const count = cart.reduce((total, item) => total + item.quantity, 0);
      
      document.querySelectorAll(".cart-count-badge").forEach(badge => {
        badge.innerText = count;
        if (count > 0) {
          badge.classList.remove("hidden");
        } else {
          badge.classList.add("hidden");
        }
      });
    }

    const fmtCurrency = (v) => new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(v);

    function renderCartItems() {
      const cart = getStoredCart();
      const container = document.getElementById("cart-items-container");
      container.innerHTML = "";

      if (cart.length === 0) {
        container.innerHTML = `
          <div class="h-full flex flex-col items-center justify-center p-8 text-center text-zinc-400 font-sans space-y-3">
            <i class="fa-solid fa-basket-shopping text-4xl text-zinc-300"></i>
            <p class="text-xs">Your shopping cart is feeling a bit light! Explore our premium classifications and instruments list to load items.</p>
          </div>
        `;
        document.getElementById("cart-summary-subtotal").innerText = "₹0";
        document.getElementById("cart-summary-discount-row").classList.add("hidden");
        document.getElementById("cart-summary-total").innerText = "₹0";
        document.getElementById("cart-checkout-btn").disabled = true;
        document.getElementById("cart-checkout-btn").classList.add("opacity-50", "cursor-not-allowed");
        return;
      }

      document.getElementById("cart-checkout-btn").disabled = false;
      document.getElementById("cart-checkout-btn").classList.remove("opacity-50", "cursor-not-allowed");

      let subtotal = 0;
      cart.forEach(item => {
        const inst = instrumentsList.find(i => i.id === item.id);
        if (!inst) return;

        subtotal += inst.price * item.quantity;

        const row = document.createElement("div");
        row.className = "flex items-center gap-4 bg-white border border-brand-beige/55 p-3.5 rounded-xl shadow-xs";
        row.innerHTML = `
          <img src="${inst.image}" alt="${inst.name}" class="w-16 h-16 rounded-md object-cover border border-brand-beige/30" referrerpolicy="no-referrer">
          <div class="flex-1 min-w-0 space-y-1">
            <h4 class="font-serif text-sm font-semibold truncate text-brand-charcoal">${inst.name}</h4>
            <div class="flex items-center justify-between">
              <span class="text-xs font-mono text-zinc-500">${fmtCurrency(inst.price)}</span>
              <!-- Quantity adjustment controls -->
              <div class="flex items-center gap-2">
                <button type="button" onclick="changeCartItemQty(${inst.id}, -1)" class="w-6 h-6 rounded-full bg-brand-custard hover:bg-brand-beige/40 flex items-center justify-center font-bold text-xs cursor-pointer">-</button>
                <span class="font-bold text-xs w-6 text-center text-brand-charcoal">${item.quantity}</span>
                <button type="button" onclick="changeCartItemQty(${inst.id}, 1)" class="w-6 h-6 rounded-full bg-brand-custard hover:bg-brand-beige/40 flex items-center justify-center font-bold text-xs cursor-pointer">+</button>
              </div>
            </div>
          </div>
          <button type="button" onclick="deleteCartItem(${inst.id})" class="text-zinc-400 hover:text-red-500 text-sm p-1.5 cursor-pointer">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        `;
        container.appendChild(row);
      });

      let discountPct = 0;
      if (subtotal > 10000) {
        discountPct = 30;
      } else if (subtotal > 5000) {
        discountPct = 20;
      }

      const discAmt = Math.round((subtotal * discountPct) / 100);
      const totalAmount = subtotal - discAmt;

      document.getElementById("cart-summary-subtotal").innerText = fmtCurrency(subtotal);
      const discRow = document.getElementById("cart-summary-discount-row");
      if (discountPct > 0) {
        discRow.classList.remove("hidden");
        document.getElementById("cart-summary-discount-label").innerText = `Promo Discount (${discountPct}% OFF):`;
        document.getElementById("cart-summary-discount-val").innerText = `-${fmtCurrency(discAmt)}`;
      } else {
        discRow.classList.add("hidden");
      }
      document.getElementById("cart-summary-total").innerText = fmtCurrency(totalAmount);
    }

    function triggerCartCheckout() {
      const cart = getStoredCart();
      if (cart.length === 0) return;

      isCartCheckoutMode = true;
      selectedBuyInstrument = null;
      toggleCartDrawer(false);

      document.getElementById("buy-inst-name").innerText = "Item Cart Checkout Suite";
      document.getElementById("buy-inst-unit").innerText = "Multipack Bundle";
      document.getElementById("buy-qty-row").classList.add("hidden");
      
      const summaryBox = document.getElementById("checkout-items-summary");
      summaryBox.classList.remove("hidden");

      let summaryHtml = "";
      let subtotal = 0;
      
      cart.forEach(item => {
        const inst = instrumentsList.find(i => i.id === item.id);
        if (inst) {
          const itemTotal = inst.price * item.quantity;
          subtotal += itemTotal;
          summaryHtml += `
            <div class="flex justify-between items-center text-xs pb-1 border-b border-brand-beige/25 last:border-0 last:pb-0 font-sans">
              <span class="truncate whitespace-nowrap overflow-ellipsis max-w-64 text-brand-charcoal">
                ${inst.name} <span class="text-brand-orange font-bold ml-1 text-[10px]">x${item.quantity}</span>
              </span>
              <span class="font-mono font-medium text-zinc-600">${fmtCurrency(itemTotal)}</span>
            </div>
          `;
        }
      });
      summaryBox.innerHTML = summaryHtml;

      let discountPct = 0;
      if (subtotal > 10000) {
        discountPct = 30;
      } else if (subtotal > 5000) {
        discountPct = 20;
      }

      const discAmt = Math.round((subtotal * discountPct) / 100);
      const finalPaidAmount = subtotal - discAmt;

      document.getElementById("calc-original").innerText = fmtCurrency(subtotal);
      const discDiv = document.getElementById("calc-div-discount");
      if (discountPct > 0) {
        discDiv.classList.remove("hidden");
        document.getElementById("calc-discount-pct").innerText = `Special Promo Volume (${discountPct}% OFF):`;
        document.getElementById("calc-discount-amt").innerText = `-${fmtCurrency(discAmt)}`;
      } else {
        discDiv.classList.add("hidden");
      }
      document.getElementById("calc-final").innerText = fmtCurrency(finalPaidAmount);

      document.getElementById("purchase-modal").classList.remove("opacity-0", "pointer-events-none");
    }

    function adjustCheckoutQuantity(dir) {
      const val = selectedBuyQuantity + dir;
      if (val >= 1 && val <= 10) {
        selectedBuyQuantity = val;
        document.getElementById("buy-quantity").value = val;
        recalculatePurchaseTiers();
      }
    }

    // Handle INR Discount Offers dynamically: 
    // 20% discount if total > ₹5,000 | 30% discount if total > ₹10,000
    function recalculatePurchaseTiers() {
      if (!selectedBuyInstrument) return;

      const subtotal = selectedBuyInstrument.price * selectedBuyQuantity;
      let discountPct = 0;
      if (subtotal > 10000) {
        discountPct = 30;
      } else if (subtotal > 5000) {
        discountPct = 20;
      }

      const discAmt = Math.round((subtotal * discountPct) / 100);
      const finalAmount = subtotal - discAmt;

      const format = (v) => new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
      }).format(v);

      document.getElementById("calc-original").innerText = format(subtotal);
      
      const discWrapper = document.getElementById("calc-div-discount");
      if (discountPct > 0) {
        discWrapper.classList.remove("hidden");
        document.getElementById("calc-discount-pct").innerText = `Special Offer (${discountPct}% OFF):`;
        document.getElementById("calc-discount-amt").innerText = `-${format(discAmt)}`;
      } else {
        discWrapper.classList.add("hidden");
      }

      document.getElementById("calc-final").innerText = format(finalAmount);
    }

    // Generate and show print Invoice & auto dispatch Emails via EmailJS
    function handleOrderSubmission(event) {
      event.preventDefault();
      
      if (!isCartCheckoutMode && !selectedBuyInstrument) return;

      // Read form data values
      const name = document.getElementById("buy-name").value.trim();
      const phone = document.getElementById("buy-phone").value.trim();
      const email = document.getElementById("buy-email").value.trim();
      const address = document.getElementById("buy-address").value.trim();
      const payment = document.querySelector("input[name='payment-method']:checked").value;

      // Inputs validation
      if (!name || !phone || !email || !address) {
        showNoticeToast("fa-solid fa-triangle-exclamation", "Form Invalid", "Please fill in all checkout fields accurately.");
        return;
      }
      if (phone.length < 10) {
        showNoticeToast("fa-solid fa-triangle-exclamation", "Phone Incorrect", "Please provide a valid 10-digit mobile contact.");
        return;
      }

      const fmt = (v) => new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
      }).format(v);

      let subTotal = 0;
      let discountPct = 0;
      let discAmt = 0;
      let finalPaid = 0;

      let productNameText = "";
      let quantityText = "";
      let unitPriceText = "";

      let invProdNamesHTML = "";
      let invProdQtysHTML = "";
      let invProdUnitsHTML = "";
      let invProdTotalsHTML = "";

      if (isCartCheckoutMode) {
        const cart = getStoredCart();
        if (cart.length === 0) return;

        productNameText = cart.map(item => {
          const itemInst = instrumentsList.find(i => i.id === item.id);
          return itemInst ? `${itemInst.name} (x${item.quantity})` : "";
        }).filter(Boolean).join(" | ");

        quantityText = cart.map(item => item.quantity).join(", ");
        unitPriceText = cart.map(item => {
          const itemInst = instrumentsList.find(i => i.id === item.id);
          return itemInst ? fmt(itemInst.price) : "";
        }).filter(Boolean).join(", ");

        const namesArr = [];
        const qtysArr = [];
        const unitsArr = [];
        const totalsArr = [];

        cart.forEach(item => {
          const itemInst = instrumentsList.find(i => i.id === item.id);
          if (itemInst) {
            const itemTotal = itemInst.price * item.quantity;
            subTotal += itemTotal;
            namesArr.push(itemInst.name);
            qtysArr.push(`${item.quantity}x`);
            unitsArr.push(fmt(itemInst.price));
            totalsArr.push(fmt(itemTotal));
          }
        });

        invProdNamesHTML = namesArr.join("<br>");
        invProdQtysHTML = qtysArr.join("<br>");
        invProdUnitsHTML = unitsArr.join("<br>");
        invProdTotalsHTML = totalsArr.join("<br>");

      } else {
        const inst = selectedBuyInstrument;
        subTotal = inst.price * selectedBuyQuantity;

        productNameText = inst.name;
        quantityText = `${selectedBuyQuantity}`;
        unitPriceText = fmt(inst.price);

        invProdNamesHTML = inst.name;
        invProdQtysHTML = `${selectedBuyQuantity}x`;
        invProdUnitsHTML = fmt(inst.price);
        invProdTotalsHTML = fmt(subTotal);
      }

      if (subTotal > 10000) {
        discountPct = 30;
      } else if (subTotal > 5000) {
        discountPct = 20;
      }

      discAmt = Math.round((subTotal * discountPct) / 100);
      finalPaid = subTotal - discAmt;

      // Create transaction stamp
      const invNumber = "MS-2026-" + Math.floor(Math.random() * 900000 + 100000);
      const todayDate = new Date();
      const formattedDateStr = todayDate.toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      }) + " at " + todayDate.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });

      // Build and Render Invoice dialog popup details
      document.getElementById("inv-no").innerText = invNumber;
      document.getElementById("inv-date").innerText = formattedDateStr;
      
      document.getElementById("inv-cust-name").innerText = name;
      document.getElementById("inv-cust-phone").innerText = phone;
      document.getElementById("inv-cust-email").innerText = email;
      document.getElementById("inv-cust-address").innerText = address;
      document.getElementById("inv-payment-meth").innerText = payment;

      document.getElementById("inv-prod-name").innerHTML = invProdNamesHTML;
      document.getElementById("inv-prod-qty").innerHTML = invProdQtysHTML;
      document.getElementById("inv-prod-unit").innerHTML = invProdUnitsHTML;
      document.getElementById("inv-prod-total").innerHTML = invProdTotalsHTML;

      document.getElementById("inv-sum-sub").innerText = fmt(subTotal);
      document.getElementById("inv-sum-disc").innerText = discountPct > 0 ? `-${fmt(discAmt)} (${discountPct}% OFF)` : "No Discount Coupon Applied";
      document.getElementById("inv-sum-final").innerText = fmt(finalPaid);

      // Trigger Invoice popup open view
      document.getElementById("invoice-modal").classList.remove("opacity-0", "pointer-events-none");

      // -------------------------------------------------------------
      // B) SEND PURCHASE INVOICE EMAIL INTEGRATION VIA EMAILJS
      // -------------------------------------------------------------
      const emailParams = {
        to_email: email,
        customer_name: name,
        invoice_number: invNumber,
        product_name: productNameText,
        quantity: quantityText,
        unit_price: unitPriceText,
        discount_reduction: fmt(discAmt),
        final_payable: fmt(finalPaid),
        shipping_address: address,
        support_hotline: "+91 98765 43210"
      };

      console.log("Transmission initialized: Despatching Invoice verification data payload to customer email via EmailJS...", emailParams);

      emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.purchaseTemplateId, emailParams)
        .then(() => {
          showNoticeToast(
            "fa-solid fa-envelope",
            "Order Email Transmitted",
            `A legal copy of invoice <strong>${invNumber}</strong> was sent matching <strong>${email}</strong> successfully!`
          );
        })
        .catch((err) => {
          console.warn("EmailJS did not complete sending because default placeholders are in active setup. Simulated response fallback triggers.", err);
          showNoticeToast(
            "fa-solid fa-envelope",
            "Invoice Registered",
            `A copy of receipt <strong>${invNumber}</strong> was compiled. Ready to export manually!`
          );
        });
        // ─────────────────────────────────────────────────────────────────
// PASTE THIS BLOCK right after the emailjs.send(...) block
// inside your handleOrderSubmission() function
// ─────────────────────────────────────────────────────────────────

const orderPayload = {
  invoice_number:   invNumber,
  order_date:       formattedDateStr,
  customer_name:    name,
  customer_phone:   phone,
  customer_email:   email,
  shipping_address: address,
  payment_method:   payment,
  products:         productNameText,       // already built in your code
  subtotal:         subTotal,
  discount_pct:     discountPct,
  discount_amount:  discAmt,
  final_paid:       finalPaid
};

fetch("http://localhost:5000/save-order", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(orderPayload)
})
  .then(res => res.json())
  .then(result => {
    if (result.success) {
      console.log("Order saved to DB →", result.invoice);
    }
  })
  .catch(err => {
    console.warn("DB save failed (is the Python server running?):", err);
  });

      // Reset and clear cart on success
      if (isCartCheckoutMode) {
        localStorage.removeItem("music_store_cart_data");
        updateCartUI();
      }

      document.getElementById("purchase-form").reset();
      closePurchaseModal();
    }

    function closeInvoiceModal() {
      document.getElementById("invoice-modal").classList.add("opacity-0", "pointer-events-none");
    }

    // -------------------------------------------------------------
    // 8. CONTACT SUBMISSION HANDLER (API TRANSMISSION)
    // -------------------------------------------------------------
    function handleContactSubmission(event) {
      event.preventDefault();

      const name = document.getElementById("contact-name").value.trim();
      const email = document.getElementById("contact-email").value.trim();
      const phone = document.getElementById("contact-phone").value.trim();
      const genre = document.getElementById("contact-genre").value;
      const subject = document.getElementById("contact-subj").value.trim();
      const message = document.getElementById("contact-msg").value.trim();

      if (!name || !email || !phone || !subject || !message) {
        showNoticeToast("fa-solid fa-triangle-exclamation", "Input Fields Missing", "Please provide required contact inputs.");
        return;
      }

      // Prepare contact parameters
      const contactParams = {
        from_name: name,
        from_email: email,
        phone_number: phone,
        favorite_genre: genre,
        inquiry_subject: subject,
        inquiry_content: message
      };

      console.log("Connecting link: transmitting contact inquiry payload via EmailJS keys...", contactParams);

      emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.contactTemplateId, contactParams)
        .then(() => {
          showNoticeToast(
            "fa-solid fa-circle-check",
            "Message Sent Successfully!",
            "Thank you for contacting us. Our specialists will write back within 1 hour."
          );
        })
        .catch((err) => {
          console.warn("EmailJS contact sending fallback. Proceeding in testing mode. Live emails requires customizing the Service & Template keys.", err);
          showNoticeToast(
            "fa-solid fa-paper-plane",
            "Message Registered!",
            `<strong>Thank you, ${name}!</strong> Your inquiry regarding "${subject}" is safely logged into showroom care desk.`
          );
        });

      // Clean inputs
      document.getElementById("contact-form").reset();
    }

    // -------------------------------------------------------------
    // 10. SYSTEM UTILS, STICKY HEADER & FLOATING TOASTS
    // -------------------------------------------------------------
    function handleWindowScrolling() {
      const navbar = document.getElementById("navbar");
      const backToTop = document.getElementById("backToTop");

      // Sticky header background shift
      if (window.scrollY > 50) {
        navbar.classList.add("bg-brand-cream", "shadow-md", "py-2.5");
        navbar.classList.remove("bg-brand-cream/90", "py-4");
      } else {
        navbar.classList.remove("bg-brand-cream", "shadow-md", "py-2.5");
        navbar.classList.add("bg-brand-cream/90", "py-4");
      }

      // Back to top floating button visibility
      if (window.scrollY > 400) {
        backToTop.classList.remove("opacity-0", "pointer-events-none");
        backToTop.classList.add("opacity-100");
      } else {
        backToTop.classList.add("opacity-0", "pointer-events-none");
        backToTop.classList.remove("opacity-100");
      }
    }

    // Scrolling to top directly
    const backToTopBtn = document.getElementById("backToTop");
    if (backToTopBtn) {
      backToTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    // Hamburger Mobile Drawer toggler
    const burgerBtn = document.getElementById("hamburger");
    const mobileMenu = document.getElementById("mobile-menu");
    const burgerIcon = document.getElementById("hamburger-icon");

    if (burgerBtn && mobileMenu) {
      burgerBtn.addEventListener("click", () => {
        mobileMenu.classList.toggle("hidden");
        const isOpen = !mobileMenu.classList.contains("hidden");
        if (isOpen) {
          burgerIcon.className = "fa-solid fa-xmark text-xl animate-spin-pulse";
        } else {
          burgerIcon.className = "fa-solid fa-bars text-xl";
        }
      });
    }

    // Close mobile links on single action click
    document.querySelectorAll(".mobile-nav-link").forEach(link => {
      link.addEventListener("click", () => {
        if (mobileMenu) {
          mobileMenu.classList.add("hidden");
          burgerIcon.className = "fa-solid fa-bars text-xl";
        }
      });
    });

    // -------------------------------------------------------------
    // EMAILJS INTEGRATION SETUP HANDLERS
    // -------------------------------------------------------------
    function openEmailJSConfigModal() {
      // Load stored configurations into input fields
      document.getElementById("input-public-key").value = localStorage.getItem("emailjs_public_key") || EMAILJS_CONFIG.publicKey;
      document.getElementById("input-service-id").value = localStorage.getItem("emailjs_service_id") || EMAILJS_CONFIG.serviceId;
      document.getElementById("input-purchase-template").value = localStorage.getItem("emailjs_purchase_template_id") || EMAILJS_CONFIG.purchaseTemplateId;
      document.getElementById("input-contact-template").value = localStorage.getItem("emailjs_contact_template_id") || EMAILJS_CONFIG.contactTemplateId;

      // Open Modal
      document.getElementById("emailjs-modal").classList.remove("opacity-0", "pointer-events-none");
      
      updateEmailJSStatusVisuals();
    }

    function closeEmailJSConfigModal() {
      document.getElementById("emailjs-modal").classList.add("opacity-0", "pointer-events-none");
    }

    function copyTemplateKeys(type) {
      let keys = "";
      if (type === "receipt") {
        keys = "to_email\ncustomer_name\ninvoice_number\nproduct_name\nquantity\nunit_price\ndiscount_reduction\nfinal_payable\nshipping_address";
      } else if (type === "contact") {
        keys = "from_name\nfrom_email\nphone_number\nfavorite_genre\ninquiry_subject\ninquiry_content";
      }
      navigator.clipboard.writeText(keys).then(() => {
        showNoticeToast("fa-regular fa-copy", "Keys Copied", "The exact variable labels were copied to your clipboard!");
      }).catch(err => {
        console.error("Clipboard copy failed:", err);
      });
    }

    function updateEmailJSStatusVisuals() {
      const badge = document.getElementById("emailjs-status-badge");
      const desc = document.getElementById("emailjs-status-desc");
      const unconfigDot = document.getElementById("emailjs-unconfigured-dot");
      const configDot = document.getElementById("emailjs-configured-dot");

      const isLive = EMAILJS_CONFIG.publicKey && EMAILJS_CONFIG.publicKey !== "YOUR_PUBLIC_KEY";

      if (isLive) {
        if (badge) {
          badge.className = "inline-block px-2.5 py-1 text-[10px] font-bold rounded-sm uppercase tracking-wider bg-emerald-100 text-emerald-800 border border-emerald-200 shrink-0";
          badge.innerText = "LIVE ACTIVE MODE";
        }
        if (desc) {
          desc.innerText = "Email delivery is live! Orders and contact form data are routed directly.";
        }
        if (unconfigDot) unconfigDot.classList.add("hidden");
        if (configDot) configDot.classList.remove("hidden");
      } else {
        if (badge) {
          badge.className = "inline-block px-2.5 py-1 text-[10px] font-bold rounded-sm uppercase tracking-wider bg-amber-100 text-amber-800 border border-amber-200 shrink-0";
          badge.innerText = "SIMULATED DEMO MODE";
        }
        if (desc) {
          desc.innerText = "Emails are simulated as in-app dashboard logs. Credentials are blank.";
        }
        if (unconfigDot) unconfigDot.classList.remove("hidden");
        if (configDot) configDot.classList.add("hidden");
      }
    }

    function saveEmailJSConfig(event) {
      event.preventDefault();

      const pubKey = document.getElementById("input-public-key").value.trim();
      const serviceId = document.getElementById("input-service-id").value.trim();
      const purchaseTemplate = document.getElementById("input-purchase-template").value.trim();
      const contactTemplate = document.getElementById("input-contact-template").value.trim();

      localStorage.setItem("emailjs_public_key", pubKey);
      localStorage.setItem("emailjs_service_id", serviceId);
      localStorage.setItem("emailjs_purchase_template_id", purchaseTemplate);
      localStorage.setItem("emailjs_contact_template_id", contactTemplate);

      // Update configuration object in memory
      EMAILJS_CONFIG.publicKey = pubKey;
      EMAILJS_CONFIG.serviceId = serviceId;
      EMAILJS_CONFIG.purchaseTemplateId = purchaseTemplate;
      EMAILJS_CONFIG.contactTemplateId = contactTemplate;

      // Re-initialize EmailJS
      emailjs.init({
        publicKey: pubKey
      });

      updateEmailJSStatusVisuals();
      logDiagnosticMessage("System", `Live keys loaded successfully! Connection re-initialized with Public Key: ${pubKey.slice(0, 8)}...`);

      showNoticeToast("fa-solid fa-cloud-arrow-up", "Configuration Saved", "Your live EmailJS integration is active!");
    }

    function resetEmailJSDemo() {
      localStorage.removeItem("emailjs_public_key");
      localStorage.removeItem("emailjs_service_id");
      localStorage.removeItem("emailjs_purchase_template_id");
      localStorage.removeItem("emailjs_contact_template_id");

      EMAILJS_CONFIG.publicKey = "Vxb6_hOZUkMF29L51";
      EMAILJS_CONFIG.serviceId = "service_mlob3ud";
      EMAILJS_CONFIG.purchaseTemplateId = "template_sr27cua";
      EMAILJS_CONFIG.contactTemplateId = "template_rdcmtgn";

      document.getElementById("input-public-key").value = "Vxb6_hOZUkMF29L51";
      document.getElementById("input-service-id").value = "service_mlob3ud";
      document.getElementById("input-purchase-template").value = "template_sr27cua";
      document.getElementById("input-contact-template").value = "template_rdcmtgn";

      // Re-initialize 
      emailjs.init({
        publicKey: EMAILJS_CONFIG.publicKey
      });

      updateEmailJSStatusVisuals();
      logDiagnosticMessage("System", "Credentials restored to your permanent default configurations.");

      showNoticeToast("fa-solid fa-arrow-rotate-left", "Integration Restored", "Restored to your permanent production keys!");
    }

    function logDiagnosticMessage(source, text, isError = false) {
      const logger = document.getElementById("diagnostic-log-body");
      if (!logger) return;

      const timestamp = new Date().toLocaleTimeString();
      const p = document.createElement("div");
      if (isError) {
        p.className = "text-red-400";
        p.innerHTML = `<span class="text-zinc-400">[${timestamp}] [${source}]</span> <span class="font-bold">Error:</span> ${text}`;
      } else {
        p.className = "text-emerald-400";
        p.innerHTML = `<span class="text-zinc-400">[${timestamp}] [${source}]</span> ${text}`;
      }
      
      // Let's replace the placeholder text if it's there
      if (logger.innerHTML.includes("Awaiting inputs or test execution")) {
        logger.innerHTML = "";
      }

      logger.appendChild(p);
      logger.scrollTop = logger.scrollHeight;
    }

    function sendDiagnosticTestEmail() {
      const recipient = document.getElementById("test-email-address").value.trim();
      const btn = document.getElementById("btn-diagnostic-test");

      if (!recipient) {
        showNoticeToast("fa-solid fa-triangle-exclamation", "Input Recipient Required", "Please specify a recipient email address for testing.");
        return;
      }

      if (EMAILJS_CONFIG.publicKey === "YOUR_PUBLIC_KEY" || !EMAILJS_CONFIG.publicKey) {
        logDiagnosticMessage("Test Runner", "Block command: Cannot execute live transaction with dummy credentials. Please paste active keys first and click 'Save Verification Keys'.", true);
        showNoticeToast("fa-solid fa-circle-exclamation", "Action Blocked", "Please verify setup keys before running mail diagnostics.");
        return;
      }

      btn.disabled = true;
      btn.innerText = "Sending...";
      logDiagnosticMessage("Test Runner", `Despatching live test package to ${recipient} using Contact Inquiry Template...`);

      const testParams = {
        from_name: "EmailJS Integration Test Assistant",
        from_email: recipient,
        phone_number: "+91 SHOWROOM TEST",
        favorite_genre: "Concert Acoustics",
        inquiry_subject: "EmailJS Integration Verified Successfully",
        inquiry_content: "Success! Your EmailJS live credentials inside the Music Store has completed successful SMTP delivery! Standard form submissions are now ready to receive orders in your mailbox."
      };

      try {
        if (typeof emailjs === "undefined") {
          throw new Error("The EmailJS script library is not loaded/defined in your browser. (This usually happens if an ad-blocker is active or CDN is blocked).");
        }

        emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.contactTemplateId, testParams)
          .then(() => {
            logDiagnosticMessage("Test Runner", "Verification completed! EmailJS responded with status 200 (OK). Check your inbox!");
            showNoticeToast("fa-solid fa-circle-check", "Test Succeeded!", "Diagnostic email transmitted successfully! Check spam folder if not found.");
            btn.disabled = false;
            btn.innerText = "Run Mail Test";
          })
          .catch(err => {
            const errMsg = err && err.text ? err.text : (typeof err === 'string' ? err : JSON.stringify(err));
            logDiagnosticMessage("EmailJS SDK", errMsg, true);
            showNoticeToast("fa-solid fa-triangle-exclamation", "SMTP Delivery Failed", "EmailJS returned connection warnings. See logs.");
            btn.disabled = false;
            btn.innerText = "Run Mail Test";
          });
      } catch (err) {
        logDiagnosticMessage("System Error", err.message || "An unexpected error occurred during delivery.", true);
        showNoticeToast("fa-solid fa-circle-exclamation", "Script Error", "See the diagnostic shell log for details.");
        btn.disabled = false;
        btn.innerText = "Run Mail Test";
      }
    }

    // Call state diagnostics on startup
    updateEmailJSStatusVisuals();

    // Elegant Toast Notification engine
    function showNoticeToast(icon, title, text) {
      const frame = document.getElementById("toast-bin");
      if (!frame) return;

      const card = document.createElement("div");
      card.className = "bg-white/95 backdrop-blur border border-brand-beige/50 text-zinc-800 p-4 rounded-xl shadow-lg flex items-start gap-3 pointer-events-auto transition-all duration-300 transform translate-x-12 opacity-0 select-none max-w-sm";
      card.innerHTML = `
        <div class="w-8 h-8 rounded-full bg-brand-orange/10 flex items-center justify-center text-brand-orange text-sm shrink-0">
          <i class="${icon}"></i>
        </div>
        <div class="space-y-0.5">
          <strong class="block text-xs font-bold text-brand-charcoal">${title}</strong>
          <p class="text-[11px] text-zinc-500 leading-normal font-sans">${text}</p>
        </div>
      `;

      frame.appendChild(card);
      
      // Delay to allow ease transition entry
      setTimeout(() => {
        card.classList.remove("translate-x-12", "opacity-0");
      }, 50);

      // Automated decay layout
      setTimeout(() => {
        card.classList.add("translate-x-12", "opacity-0");
        setTimeout(() => {
          card.remove();
        }, 300);
      }, 5500);
    }