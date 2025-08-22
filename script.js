 // DOM element references
      const categorySelect = document.getElementById("category");
      const fromUnitSelect = document.getElementById("fromUnit");
      const toUnitSelect = document.getElementById("toUnit");
      const inputValue = document.getElementById("inputValue");
      const resultDisplay = document.getElementById("result");
      const resultLabel = document.getElementById("result-label");

      // Conversion data structure
      const units = {
        length: {
          meters: {
            name: "Meters (m)",
            toBase: (val) => val,
            fromBase: (val) => val,
          },
          kilometers: {
            name: "Kilometers (km)",
            toBase: (val) => val * 1000,
            fromBase: (val) => val / 1000,
          },
          centimeters: {
            name: "Centimeters (cm)",
            toBase: (val) => val / 100,
            fromBase: (val) => val * 100,
          },
          millimeters: {
            name: "Millimeters (mm)",
            toBase: (val) => val / 1000,
            fromBase: (val) => val * 1000,
          },
          micrometers: {
            name: "Micrometers (µm)",
            toBase: (val) => val / 1e6,
            fromBase: (val) => val * 1e6,
          },
          nanometers: {
            name: "Nanometers (nm)",
            toBase: (val) => val / 1e9,
            fromBase: (val) => val * 1e9,
          },
          miles: {
            name: "Miles (mi)",
            toBase: (val) => val * 1609.34,
            fromBase: (val) => val / 1609.34,
          },
          yards: {
            name: "Yards (yd)",
            toBase: (val) => val * 0.9144,
            fromBase: (val) => val / 0.9144,
          },
          feet: {
            name: "Feet (ft)",
            toBase: (val) => val * 0.3048,
            fromBase: (val) => val / 0.3048,
          },
          inches: {
            name: "Inches (in)",
            toBase: (val) => val * 0.0254,
            fromBase: (val) => val / 0.0254,
          },
        },
        weight: {
          kilograms: {
            name: "Kilograms (kg)",
            toBase: (val) => val,
            fromBase: (val) => val,
          },
          grams: {
            name: "Grams (g)",
            toBase: (val) => val / 1000,
            fromBase: (val) => val * 1000,
          },
          milligrams: {
            name: "Milligrams (mg)",
            toBase: (val) => val / 1e6,
            fromBase: (val) => val * 1e6,
          },
          micrograms: {
            name: "Micrograms (µg)",
            toBase: (val) => val / 1e9,
            fromBase: (val) => val * 1e9,
          },
          metric_tons: {
            name: "Metric tons (t)",
            toBase: (val) => val * 1000,
            fromBase: (val) => val / 1000,
          },
          pounds: {
            name: "Pounds (lb)",
            toBase: (val) => val * 0.453592,
            fromBase: (val) => val / 0.453592,
          },
          ounces: {
            name: "Ounces (oz)",
            toBase: (val) => val * 0.0283495,
            fromBase: (val) => val / 0.0283495,
          },
          stones: {
            name: "Stones (st)",
            toBase: (val) => val * 6.35029,
            fromBase: (val) => val / 6.35029,
          },
        },
        temperature: {
          celsius: {
            name: "Celsius (°C)",
            toBase: (val) => val,
            fromBase: (val) => val,
          },
          fahrenheit: {
            name: "Fahrenheit (°F)",
            toBase: (val) => ((val - 32) * 5) / 9,
            fromBase: (val) => (val * 9) / 5 + 32,
          },
          kelvin: {
            name: "Kelvin (K)",
            toBase: (val) => val - 273.15,
            fromBase: (val) => val + 273.15,
          },
        },
        volume: {
          liters: {
            name: "Liters (L)",
            toBase: (val) => val,
            fromBase: (val) => val,
          },
          milliliters: {
            name: "Milliliters (mL)",
            toBase: (val) => val / 1000,
            fromBase: (val) => val * 1000,
          },
          cubic_meters: {
            name: "Cubic meters (m³)",
            toBase: (val) => val * 1000,
            fromBase: (val) => val / 1000,
          },
          cubic_centimeters: {
            name: "Cubic centimeters (cm³)",
            toBase: (val) => val / 1000,
            fromBase: (val) => val * 1000,
          },
          cubic_inches: {
            name: "Cubic inches (in³)",
            toBase: (val) => val * 0.0163871,
            fromBase: (val) => val / 0.0163871,
          },
          cubic_feet: {
            name: "Cubic feet (ft³)",
            toBase: (val) => val * 28.3168,
            fromBase: (val) => val / 28.3168,
          },
          gallons: {
            name: "Gallons (US gal)",
            toBase: (val) => val * 3.78541,
            fromBase: (val) => val / 3.78541,
          },
          quarts: {
            name: "Quarts (US qt)",
            toBase: (val) => val * 0.946353,
            fromBase: (val) => val / 0.946353,
          },
          pints: {
            name: "Pints (US pt)",
            toBase: (val) => val * 0.473176,
            fromBase: (val) => val / 0.473176,
          },
          cups: {
            name: "Cups (US cup)",
            toBase: (val) => val * 0.236588,
            fromBase: (val) => val / 0.236588,
          },
          tablespoons: {
            name: "Tablespoons (tbsp)",
            toBase: (val) => val * 0.0147868,
            fromBase: (val) => val / 0.0147868,
          },
          teaspoons: {
            name: "Teaspoons (tsp)",
            toBase: (val) => val * 0.00492892,
            fromBase: (val) => val / 0.00492892,
          },
        },
        area: {
          sq_meters: {
            name: "Square meters (m²)",
            toBase: (val) => val,
            fromBase: (val) => val,
          },
          sq_kilometers: {
            name: "Square kilometers (km²)",
            toBase: (val) => val * 1e6,
            fromBase: (val) => val / 1e6,
          },
          sq_feet: {
            name: "Square feet (ft²)",
            toBase: (val) => val * 0.092903,
            fromBase: (val) => val / 0.092903,
          },
          sq_yards: {
            name: "Square yards (yd²)",
            toBase: (val) => val * 0.836127,
            fromBase: (val) => val / 0.836127,
          },
          acres: {
            name: "Acres (ac)",
            toBase: (val) => val * 4046.86,
            fromBase: (val) => val / 4046.86,
          },
          hectares: {
            name: "Hectares (ha)",
            toBase: (val) => val * 10000,
            fromBase: (val) => val / 10000,
          },
        },
        speed: {
          meters_per_second: {
            name: "Meters per second (m/s)",
            toBase: (val) => val,
            fromBase: (val) => val,
          },
          kilometers_per_hour: {
            name: "Kilometers per hour (km/h)",
            toBase: (val) => val / 3.6,
            fromBase: (val) => val * 3.6,
          },
          miles_per_hour: {
            name: "Miles per hour (mph)",
            toBase: (val) => val / 2.237,
            fromBase: (val) => val * 2.237,
          },
          knots: {
            name: "Knots (kt)",
            toBase: (val) => val / 1.944,
            fromBase: (val) => val * 1.944,
          },
        },
      };

      // Function to populate the unit dropdowns based on the selected category
      function populateUnitDropdowns() {
        const selectedCategory = categorySelect.value;
        const currentUnits = units[selectedCategory];

        // Clear existing options
        fromUnitSelect.innerHTML = "";
        toUnitSelect.innerHTML = "";

        // Populate with new options
        for (const unitKey in currentUnits) {
          const unit = currentUnits[unitKey];
          const optionFrom = document.createElement("option");
          optionFrom.value = unitKey;
          optionFrom.textContent = unit.name;
          fromUnitSelect.appendChild(optionFrom);

          const optionTo = document.createElement("option");
          optionTo.value = unitKey;
          optionTo.textContent = unit.name;
          toUnitSelect.appendChild(optionTo);
        }
        convertAndDisplay(); // Trigger conversion with new units
      }

      // Conversion logic
      function convertAndDisplay() {
        const selectedCategory = categorySelect.value;
        const fromUnit = fromUnitSelect.value;
        const toUnit = toUnitSelect.value;
        const value = parseFloat(inputValue.value);

        if (isNaN(value)) {
          resultDisplay.textContent = "Invalid input";
          resultLabel.textContent = "";
          return;
        }

        const currentCategoryUnits = units[selectedCategory];
        const fromUnitData = currentCategoryUnits[fromUnit];
        const toUnitData = currentCategoryUnits[toUnit];

        // Check for same unit conversion
        if (fromUnit === toUnit) {
          resultDisplay.textContent = value.toFixed(4);
          resultLabel.textContent = toUnitData.name;
          return;
        }

        // Convert to a base unit (e.g., meters for length)
        const baseValue = fromUnitData.toBase(value);
        // Convert from the base unit to the target unit
        const convertedValue = toUnitData.fromBase(baseValue);

        resultDisplay.textContent = convertedValue.toFixed(4);
        resultLabel.textContent = toUnitData.name;
      }

      // Event listeners
      categorySelect.addEventListener("change", populateUnitDropdowns);
      fromUnitSelect.addEventListener("change", convertAndDisplay);
      toUnitSelect.addEventListener("change", convertAndDisplay);
      inputValue.addEventListener("input", convertAndDisplay);

      // Initial setup
      populateUnitDropdowns();