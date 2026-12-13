import type { Project } from "@/types";

/**
 * Databricks case studies. Imported and added to the main list in projects.ts.
 * To add another Databricks project, add one more object to this array.
 */
const BASE = "/projects/greengrid-smart-pricing-databricks";

export const databricksProjects: Project[] = [
  {
    slug: "greengrid-smart-pricing-databricks",
    platform: "databricks",
    title: "GreenGrid Solutions: Smart Pricing Pilot Billing Pipeline on Databricks",
    status: "complete",
    featured: true,
    summary:
      "A Bronze-to-Silver pipeline on Databricks that replaces spreadsheet billing for a smart-energy pilot. A PySpark notebook quarantines out-of-range meter readings, hashes customer emails with SHA-256, applies a peak-hour rate and writes a billing table, with a dashboard on top. Based on a Databricks bootcamp case study.",
    businessProblem:
      "In the bootcamp scenario, GreenGrid billed 100 pilot homes from spreadsheets and investors flagged billing integrity and privacy as high risk. Meter telemetry carried negative readings and phantom spikes of up to 9,000 kWh (62 of them in December), Excel applied the peak multiplier inconsistently, and customer emails sat in plain text on a shared drive. The pilot had to move to an automated, auditable pipeline before scaling toward 50,000 nodes.",
    objective:
      "Remove bad readings before billing sees them, hash the email before anything is written, and bill each reading at a peak-aware rate that can be changed without editing code.",
    dataset: {
      source:
        "Three uploaded files: meter_readings.json, customer_pii.csv and pricing_plans.csv, saved as Bronze tables in databricksprojects.greengrid.",
      structure:
        "bronze_readings (meter readings), bronze_pii (customer email per meter) and bronze_plans (two pricing plans, Saver and Eco-Green).",
      fields: [
        "kwh",
        "meter_id",
        "status",
        "timestamp",
        "MeterID",
        "PlanID",
        "CustomerEmail",
        "PlanName",
        "BasePricePerKwh",
      ],
    },
    technologies: [
      "Databricks",
      "PySpark",
      "Delta Lake",
      "Unity Catalog",
      "Databricks Notebooks",
      "Databricks Dashboards",
      "Serverless Compute",
    ],
    architecture: [
      { label: "Uploaded Files", detail: "JSON + CSV", icon: "file" },
      { label: "Bronze Tables", detail: "readings, pii, plans", icon: "bronze", layer: "bronze" },
      { label: "Quality Filter", detail: "kWh range check", icon: "validation" },
      { label: "Hash Email", detail: "SHA-256", icon: "quality" },
      { label: "Peak-aware Billing", detail: "FinalRate x kWh", icon: "transform" },
      { label: "Silver_SmartBill", detail: "+ quarantine_readings", icon: "silver", layer: "silver" },
      { label: "Dashboard", detail: "Smart Bill Insights", icon: "analytics" },
    ],
    concepts: [
      "Medallion architecture: Bronze tables stay raw, cleaning and billing happen in Silver",
      "Quarantine before billing: bad readings never reach the bill",
      "PII protection: email replaced by a SHA-256 hash and the raw column dropped before writing",
      "Left joins from readings so a missing meter or plan lookup does not remove a reading",
      "Notebook widgets for the peak multiplier and peak window, so the rate changes without editing code",
      "Overwrite writes, so a rerun rebuilds the same two tables",
      "Unity Catalog lineage from Bronze tables to Silver and quarantine tables",
    ],
    dataQualityTechniques: [
      "Only readings above 0 and below 100 kWh continue to billing",
      "Negative and overload readings go to quarantine_readings with a Rejection_Reason",
      "Customer email hashed with SHA-256; raw email and MeterID dropped before the write",
      "Vendor status kept as received, not trusted as a quality signal",
    ],
    implementation: [
      "Upload the three source files as tables in databricksprojects.greengrid: bronze_readings, bronze_pii and bronze_plans.",
      "Read each Bronze table into a PySpark DataFrame and inspect it with display().",
      "Create notebook widgets for peak_multiplier, From_Peak and To_Peak.",
      "Build the Silver DataFrame: filter the kWh range, join the customer and plan tables, hash the email, derive the hour, apply the peak rate and calculate Bill_Amount.",
      "Write the result to Silver_SmartBill with overwrite.",
      "Build the quarantine DataFrame from the out-of-range readings, add Rejection_Reason and write it to quarantine_readings.",
      "Check the table lineage in Unity Catalog.",
      "Build the Smart Bill Insights dashboard on Silver_SmartBill.",
    ],
    screenshots: [
      {
        src: `${BASE}/01-upload-source-files.png`,
        alt: "Databricks Create or modify table from files page with the customer_pii, meter_readings.json and pricing_plans files selected",
        caption: "Step 1: the three source files uploaded as Bronze tables",
      },
      {
        src: `${BASE}/02-greengrid-schema-tables.png`,
        alt: "Catalog Explorer showing the greengrid schema with its Bronze, quarantine and Silver tables",
        caption: "The greengrid schema in Unity Catalog",
      },
      {
        src: `${BASE}/03-read-bronze-readings.png`,
        alt: "Notebook cell reading bronze_readings with a table of kwh, meter_id, status and timestamp",
        caption: "Step 2: reading the Bronze meter readings",
      },
      {
        src: `${BASE}/04-read-bronze-pii.png`,
        alt: "Notebook cell reading bronze_pii showing MeterID, PlanID and CustomerEmail",
        caption: "Bronze customer table with the email in plain text, before hashing",
      },
      {
        src: `${BASE}/05-read-bronze-plans.png`,
        alt: "Notebook cell reading bronze_plans showing the Saver and Eco-Green plans with their base price per kWh",
        caption: "Bronze pricing plans",
      },
      {
        src: `${BASE}/06-widgets-peak-window.png`,
        alt: "Notebook widgets From_Peak, Peak Multiplier and To_Peak, and the code that creates them",
        caption: "Step 3: widgets control the peak window and multiplier",
      },
      {
        src: `${BASE}/07-silver-transformation-code.png`,
        alt: "PySpark code building silver_df with a kWh filter, joins, sha2 hash, FinalRate and Bill_Amount",
        caption: "Step 4: the Silver transformation",
      },
      {
        src: `${BASE}/08-silver-dataframe-output.png`,
        alt: "Output table of silver_df with PlanID, kwh, meter_id, status, timestamp and Customer_hash",
        caption: "Silver DataFrame output: the email is now a hash",
      },
      {
        src: `${BASE}/09-write-silver-and-quarantine.png`,
        alt: "Notebook cell writing Silver_SmartBill and building and writing the quarantine_readings table",
        caption: "Steps 5 and 6: writing the Silver and quarantine tables",
      },
      {
        src: `${BASE}/10-silver-smartbill-sample-hash.png`,
        alt: "Sample data of the silver_smartbill table in Catalog Explorer showing PlanID, kwh, meter_id, status, timestamp and Customer_hash",
        caption: "silver_smartbill sample: identifiers and the hashed customer",
      },
      {
        src: `${BASE}/11-silver-smartbill-sample-billing.png`,
        alt: "Sample data of the silver_smartbill table showing PlanName, BasePricePerKwh, Hour, FinalRate and Bill_Amount",
        caption: "silver_smartbill sample: base price, hour, FinalRate and Bill_Amount",
      },
      {
        src: `${BASE}/12-unity-catalog-lineage.png`,
        alt: "Unity Catalog lineage graph linking bronze_pii, bronze_plans and bronze_readings to silver_smartbill, and bronze_readings to quarantine_readings",
        caption: "Step 7: lineage from the Bronze tables to Silver and quarantine",
      },
      {
        src: `${BASE}/13-dashboard-kpis-trend.png`,
        alt: "Smart Bill Insights dashboard with total bill amount, total energy, meters and average rate counters, and a daily bill amount trend",
        caption: "Step 8: dashboard counters and daily bill trend",
      },
      {
        src: `${BASE}/14-dashboard-plan-and-hour.png`,
        alt: "Smart Bill Insights dashboard with bill amount by plan and energy consumption by hour charts",
        caption: "Dashboard: bill amount by plan and energy by hour",
      },
    ],
    transformations: [
      {
        title: "Read the Bronze tables",
        description:
          "The three uploaded tables are read as DataFrames. Bronze stays untouched; every later step builds new tables from these.",
        language: "python",
        code: `readings_df = spark.read.table("databricksprojects.greengrid.bronze_readings")
pii_df = spark.read.table("databricksprojects.greengrid.bronze_pii")
plans_df = spark.read.table("databricksprojects.greengrid.bronze_plans")`,
      },
      {
        title: "Widgets for the peak rate",
        description:
          "The peak multiplier and the peak window are notebook widgets, so the business can test a different rate or window without editing the transformation.",
        language: "python",
        code: `from pyspark.sql.functions import *

dbutils.widgets.text("peak_multiplier", "2", "Peak Multiplier")
peak_multiplier = dbutils.widgets.get("peak_multiplier")
dbutils.widgets.dropdown("From_Peak", "18", ["18", "19", "20", "21"])
dbutils.widgets.dropdown("To_Peak", "18", ["18", "19", "20", "21"])
From_peak = dbutils.widgets.get("From_Peak")
To_peak = dbutils.widgets.get("To_Peak")`,
      },
      {
        title: "Quality filter, hash and peak-aware billing",
        description:
          "One chain builds the Silver table. Only readings above 0 and below 100 kWh are kept. The customer email is hashed with SHA-256 and the raw email and MeterID are dropped. FinalRate is the base price, multiplied inside the peak window, and Bill_Amount is kWh times FinalRate.",
        language: "python",
        code: `silver_df = (
    readings_df
    .filter((col("kwh") > 0) & (col("kwh") < 100))
    .join(pii_df, readings_df.meter_id == pii_df.MeterID, "left")
    .withColumn("Customer_hash", sha2(col("CustomerEmail"), 256))
    .join(plans_df, "PlanID", "left")
    .drop("CustomerEmail", "MeterID")
    .withColumn("Hour", hour(col("timestamp")))
    .withColumn(
        "FinalRate",
        when(
            (col("Hour") > From_peak) & (col("Hour") < To_peak),
            col("BasePricePerKwh") * peak_multiplier,
        ).otherwise(col("BasePricePerKwh")),
    )
    .withColumn("Bill_Amount", round(col("kwh") * col("FinalRate"), 2))
)`,
      },
      {
        title: "Write Silver and quarantine the rejects",
        description:
          "The billing table is written with overwrite. Readings outside the range are kept in quarantine_readings with a Rejection_Reason instead of being dropped, so every rejected reading can be reviewed.",
        language: "python",
        code: `silver_df.write.mode("overwrite").saveAsTable("databricksprojects.greengrid.Silver_SmartBill")

quarantine_df = readings_df.filter(
    (col("kwh") < 0) | (col("kwh") > 100)
).withColumn(
    "Rejection_Reason",
    when(col("kwh") < 0, "Negative Readings").otherwise("Overload"),
)
quarantine_df.write.mode("overwrite").saveAsTable("databricksprojects.greengrid.quarantine_readings")`,
      },
    ],
    dataQuality: {
      invalidRecords:
        "A reading below 0 kWh is rejected as a negative reading and one above 100 kWh as an overload. In the scenario data these include phantom spikes of up to 9,000 kWh that the vendor status flag still marks as OK.",
      dataValidation:
        "Only readings above 0 and below 100 kWh reach billing. Bill_Amount is calculated after the filter, so a rejected reading cannot produce a bill.",
      quarantine:
        "quarantine_readings keeps the original columns (kwh, meter_id, status, timestamp) and adds Rejection_Reason (Negative Readings or Overload). The vendor status is kept as received.",
    },
    result:
      "Three raw files become two governed tables, Silver_SmartBill and quarantine_readings, plus a billing dashboard.",
    results: [
      "Silver_SmartBill has 11 columns, including a SHA-256 Customer_hash and no raw email column.",
      "quarantine_readings has 5 columns: the 4 reading columns plus Rejection_Reason.",
      "Unity Catalog lineage shows bronze_readings, bronze_pii and bronze_plans feeding Silver_SmartBill, and bronze_readings feeding quarantine_readings.",
      "The Smart Bill Insights dashboard covers 100 meters, with a total bill amount of 13.33K, 75.79K kWh of energy and an average rate of 0.18 per kWh.",
    ],
    learnings: [
      "Why quality checks run before billing: a bad reading that reaches Bill_Amount produces a wrong bill silently.",
      "Hashing keeps the customer identifier usable for joins and counts while the email itself is never stored in Silver.",
      "Widgets turn business assumptions such as the peak window and multiplier into inputs instead of hard-coded values.",
      "Unity Catalog lineage gives an audit trail of which Bronze tables each Silver table was built from.",
    ],
    // github: "https://github.com/Umeshcoder3003/<repo-name>",
  },
    {
    slug: "santeflux-databricks-analytics-platform",
    platform: "databricks",
    title: "SantéFlux: Building a Versioned Health Analytics Platform on Databricks",
    status: "complete",
    featured: true,
    summary:
      "A Databricks platform built from two raw CSV extracts. Patient and event files land in a Unity Catalog volume, load into Delta tables, are joined and enriched with reusable PySpark functions held in their own notebook, and are written as a versioned Delta table that supports time travel and restore. A notebook parameter and a Databricks job run the build. Based on Databricks bootcamp case study 03.",
    businessProblem:
      "In the bootcamp scenario, a French health analytics firm copied the same derivation logic across notebooks (and the copies had drifted apart), overwrote its reporting table every morning with no way to compare or roll back, and relied on an engineer to run reports by hand. A wrong figure could not be traced or reversed.",
    objective:
      "Replace the hand-run notebooks with one platform: derived fields as shared functions defined once, the two tables joined and enriched, the result stored as a versioned Delta table, and a parameterised notebook that a job can rebuild unattended.",
    dataset: {
      source:
        "events.csv (1.79 MB) and patients.csv (227.21 KB) in the Unity Catalog volume santefluxvol, in the santeflux schema of the databricksprojects catalog.",
      structure:
        "Events: event_id, patient_id, event_ts, event_date, event_type, department, region, cost_cur, provider_id. Patients: patient_id, full_name, date_of_birth, home_address, diagnosis_code, region, consent_flag, enrolled_on, insurer. Both tables carry a region column.",
      fields: ["patient_id", "date_of_birth", "diagnosis_code", "cost_cur", "region"],
    },
    technologies: [
      "Databricks",
      "PySpark",
      "Spark SQL",
      "Delta Lake",
      "Unity Catalog",
      "Databricks Jobs",
      "Python",
    ],
    architecture: [
      { label: "CSV Files in a Volume", icon: "file", detail: "events.csv, patients.csv" },
      { label: "Delta Tables", icon: "storage", detail: "events, patients" },
      { label: "Shared Functions", icon: "transform", detail: "age_band, cost_flag, risk_score" },
      { label: "Join and Enrich", icon: "quality", detail: "Derived columns" },
      { label: "patients_risk", icon: "gold", layer: "gold", detail: "Versioned Delta table" },
      { label: "Databricks Job", icon: "databricks", detail: "Notebook task" },
    ],
    concepts: [
      "Reusable PySpark column functions kept in a separate notebook and loaded with %run",
      "Explicit schema when reading a CSV into a Delta table",
      "Left join and derived columns with withColumn, when and otherwise",
      "Delta table versioning: history, time travel and RESTORE",
      "Notebook parameters with a text widget",
      "A Databricks job with a notebook task",
    ],
    dataQualityTechniques: [
      "Explicit StructType schema (timestamp, date and double columns) on the events CSV",
      "Joining only the patient columns that are needed, so no region column is duplicated",
      "age_band returns Unknown for values outside the defined bands",
      "Versioned table: earlier versions can be read and restored",
    ],
    implementation: [
      "Uploaded events.csv and patients.csv to the Unity Catalog volume santefluxvol and created the SanteFlux schema with CREATE SCHEMA IF NOT EXISTS.",
      "Built a Functions notebook that holds only age_band, cost_flag and risk_score as column-in, column-out functions.",
      "In the main notebook, loaded the functions with %run instead of copying them.",
      "Read events.csv with an explicit schema and saved it as the Delta table events with overwrite; read patients from the patients table in the same schema and displayed both.",
      "Left-joined events to patients on patient_id, then derived age from date_of_birth and added age_band, cost_flag and risk_score with the shared functions.",
      "Changed the join to select only patient_id, date_of_birth and diagnosis_code from patients, which cut the result from 22 to 15 columns.",
      "Wrote the result as the Delta table patients_risk, then queried it.",
      "Wrote SQL for the versioning checks: an UPDATE of risk_score, DESCRIBE HISTORY, a time-travel read with VERSION AS OF 1 and a RESTORE TABLE to VERSION AS OF 0. In the saved notebook the first two and the RESTORE are commented out.",
      "Added a text widget named region (default lyon) and read it with dbutils.widgets.get.",
      "Created the job Santeflux_ETL with a notebook task named ETL_SANTEFLUX (source: Workspace) and ran it from the Run now button.",
    ],
    screenshots: [
      {
        src: "/projects/SanteFlux/1.png",
        alt: "Unity Catalog volume santefluxvol listing events.csv at 1.79 MB and patients.csv at 227.21 KB",
        caption: "Source files: events.csv and patients.csv sit in a Unity Catalog volume named santefluxvol",
      },
      {
        src: "/projects/SanteFlux/2.png",
        alt: "Notebook cell running CREATE SCHEMA IF NOT EXISTS for the SanteFlux schema in the databricksprojects catalog",
        caption: "Setup: the SanteFlux schema is created if it does not already exist",
      },
      {
        src: "/projects/SanteFlux/3.png",
        alt: "Functions notebook defining age_band with when and otherwise bands and cost_flag with a threshold of 50",
        caption: "Shared functions (1): age_band maps an age to a band and cost_flag marks costs of 50 or more as High, each defined once in its own notebook",
      },
      {
        src: "/projects/SanteFlux/4.png",
        alt: "Functions notebook defining risk_score that adds points for age band, diagnosis code and cost flag",
        caption: "Shared functions (2): risk_score adds points for age 65 and over, for a chronic diagnosis code and for a high cost, building on the other two functions",
      },
      {
        src: "/projects/SanteFlux/5.png",
        alt: "Main notebook cells that import pyspark functions, run the Functions notebook with %run and begin the event schema",
        caption: "Reuse: the main notebook pulls the shared functions in with %run instead of copying them",
      },
      {
        src: "/projects/SanteFlux/6.png",
        alt: "Cell defining an event schema with typed fields, reading events.csv from the volume and saving it as the events Delta table",
        caption: "Load: events.csv is read with an explicit schema (timestamp, date and double types) and saved as the Delta table events",
      },
      {
        src: "/projects/SanteFlux/7.png",
        alt: "Catalog Explorer sample data for the events table in the santeflux schema",
        caption: "Table check: the events table in the santeflux schema holds the loaded rows",
      },
      {
        src: "/projects/SanteFlux/8.png",
        alt: "Catalog Explorer sample data for the patients table with patient_id, full_name, date_of_birth, home_address and diagnosis_code",
        caption: "Table check: the patients table sits in the same schema, with the date of birth and diagnosis code the derivations need",
      },
      {
        src: "/projects/SanteFlux/9.png",
        alt: "Notebook cell reading the events table and displaying rows with event_id, patient_id, event_ts, event_date and event_type",
        caption: "Inspect: the events table read into a DataFrame in the main notebook",
      },
      {
        src: "/projects/SanteFlux/10.png",
        alt: "Notebook cell reading the patients table and displaying rows with patient_id, full_name, date_of_birth, home_address, diagnosis_code and region",
        caption: "Inspect: the patients table read into a DataFrame, with a region column that events also carries",
      },
      {
        src: "/projects/SanteFlux/11.png",
        alt: "Join cell: events left joined to patients on patient_id, then withColumn calls for age, age_band, cost_flag and risk_score",
        caption: "Join, first version: events left-joined to every patients column, then age, age_band, cost_flag and risk_score derived with the shared functions",
      },
      {
        src: "/projects/SanteFlux/12.png",
        alt: "Joined result table showing consent_flag, enrolled_on, insurer, age, age_band, cost_flag and risk_score columns",
        caption: "Join output: patient columns appear next to the derived age, age_band, cost_flag and risk_score (22 columns in this version)",
      },
      {
        src: "/projects/SanteFlux/13.png",
        alt: "Notebook with a region text widget defaulting to lyon and a join that selects only patient_id, date_of_birth and diagnosis_code from patients",
        caption: "Parameter and corrected join: a region widget (default lyon) is read with dbutils.widgets.get, and the join now selects only the three patient columns it needs",
      },
      {
        src: "/projects/SanteFlux/14.png",
        alt: "Cell writing joined_df to the patients_risk table in overwrite mode, with the DataFrame showing 13 more fields after the first two",
        caption: "Write: the joined result is saved as the Delta table patients_risk, now 15 columns wide",
      },
      {
        src: "/projects/SanteFlux/15.png",
        alt: "SQL cell selecting all rows from patients_risk with event and patient columns shown",
        caption: "Read back: a SQL query on patients_risk returns the stored rows",
      },
      {
        src: "/projects/SanteFlux/16.png",
        alt: "SQL cells for an UPDATE of risk_score and DESCRIBE HISTORY (commented out) and a time-travel select of patients_risk VERSION AS OF 1",
        caption: "Versioning: SQL for an UPDATE of risk_score and DESCRIBE HISTORY (both commented out in the saved notebook), then a time-travel read of version 1",
      },
      {
        src: "/projects/SanteFlux/17.png",
        alt: "Time-travel result of 10,000 plus rows above a commented-out RESTORE TABLE statement to VERSION AS OF 0",
        caption: "Restore: the version 1 read returned 10,000+ rows (display truncated), above the RESTORE TABLE statement to version 0",
      },
      {
        src: "/projects/SanteFlux/18.png",
        alt: "Databricks job Santeflux_ETL, Tasks tab, with a notebook task named ETL_SANTEFLUX and source set to Workspace",
        caption: "Job: Santeflux_ETL runs the main notebook as a notebook task named ETL_SANTEFLUX",
      },
      {
        src: "/projects/SanteFlux/19.png",
        alt: "Job run history chart for Santeflux_ETL showing two failed runs followed by a successful run on 26 November",
        caption: "Run history: two failed runs, then a successful run, on 26 November",
      },
      {
        src: "/projects/SanteFlux/20.png",
        alt: "Run timeline for ETL_SANTEFLUX showing create schema, read csv, display, write and select tasks and a total of 26 seconds",
        caption: "Successful run: the notebook ran end to end in about 26 seconds, with the table write taking 2.5 seconds",
      },
    ],
    transformations: [
      {
        title: "Shared derived-field functions",
        description:
          "Each derivation takes a column and returns a column, and lives once in the Functions notebook. risk_score reuses the other two, so a rule change happens in one place.",
        language: "python",
        code: `def age_band(x):
    return (when(x < 18, "Under 18")
            .when((x >= 18) & (x <= 39), "18-40")
            .when((x >= 40) & (x <= 64), "40-65")
            .when(x >= 65, "65 and over")
            .otherwise("Unknown"))

def cost_flag(x):
    return when(x >= 50, "High").otherwise("Normal")

def risk_score(dob_col, diag_code, amt_col):
    return (when(age_band(dob_col) == "65 and over", 2).otherwise(0)
            + when(diag_code.startswith('I10') | diag_code.startswith('E11.9'), 2).otherwise(0)
            + when(cost_flag(amt_col) == "High", 1).otherwise(0))`,
      },
      {
        title: "Join and enrich without a duplicate region column",
        description:
          "Events are left-joined to patients, but only the three patient columns the derivations need are brought in, so the two region columns never collide. Age comes from the date of birth, then the shared functions add the bands and the score.",
        language: "python",
        code: `joined_df = (
    events
    .join(patients.select("patient_id", "date_of_birth", "diagnosis_code"), "patient_id", "left")
    .withColumn("age", floor(datediff(current_timestamp(), col("date_of_birth")) / 365.25))
    .withColumn("age_band", age_band(col("age")))
    .withColumn("cost_flag", cost_flag(col("cost_cur")))
    .withColumn("risk_score", risk_score(col("age"), col("diagnosis_code"), col("cost_cur")))
)

joined_df.write.mode('overwrite').saveAsTable("databricksprojects.SanteFlux.patients_risk")`,
      },
      {
        title: "Read an earlier version and restore it",
        description:
          "Because patients_risk is a Delta table, every write is a version. A time-travel query reads the table as it was, and RESTORE rolls it back, with no separate backup.",
        language: "sql",
        code: `SELECT * FROM databricksprojects.santeflux.patients_risk VERSION AS OF 1;

RESTORE TABLE databricksprojects.santeflux.patients_risk VERSION AS OF 0;`,
      },
    ],
    dataQuality: {
      schemaValidation:
        "The events CSV is read with an explicit StructType schema (strings, a timestamp, a date and a double) instead of inferred types.",
      dataValidation:
        "A time-travel read of version 1 of patients_risk returned rows, so the table holds more than one version.",
    },
    challenges: [
      {
        challenge:
          "Both tables carry a region column, and the first join kept every patient column, producing 22 columns with region on both sides.",
        solution:
          "Selected only patient_id, date_of_birth and diagnosis_code from patients before joining, which gave a 15-column result with a single region column.",
      },
    ],
    learnings: [
      "Keeping derivation logic in one shared notebook so it cannot drift between copies",
      "Joining on a key while controlling which columns come across, to avoid ambiguous names",
      "Delta versioning for reading history and rolling back a table",
      "Parameterising a notebook so a job can run it",
    ],
    results: [
      "The ETL_SANTEFLUX job run succeeded in about 26 seconds end to end.",
      "patients_risk is a 15-column Delta table that includes age, age_band, cost_flag and risk_score.",
      "A time-travel read of version 1 returned rows (10,000+ displayed, truncated), so the table has at least two versions.",
    ],
    // TODO: explain why the first two job runs failed and what fixed them, then add that as a challenge.
    // TODO: add the schedule or trigger and a run that passes the region parameter, plus the result of the RESTORE, then set status to "complete".
    // github: "https://github.com/your-username/your-repo",
  },
    {
    slug: "northwind-spark-query-plans-databricks",
    title: "Northwind Traders: Reading Spark Query Plans on Databricks",
    platform: "databricks",
    status: "in-progress",
    featured: true,
    summary:
      "A Databricks notebook study of what Spark does beneath a line of PySpark. Vending-machine sales (vends) and a machines dimension are loaded from CSV files in a Unity Catalog volume into Delta tables, then the formatted Photon plans are read for a filter and select, a group by, a default join and a table partitioned by date. Based on a Databricks bootcamp case study.",
    businessProblem:
      "In the bootcamp scenario, a Lisbon trading company produces a Morning Market Report from a nightly batch job, and over a busy festival weekend the data is many times its usual size. The engineer wants to understand exactly how Spark reads, shuffles and joins the data before the season peaks, and how the job can read and shuffle less.",
    objective:
      "Load the two source tables, read the physical plans Spark produces for a filter, an aggregation and a join, and check how the table layout (partitioning) changes what is stored, as the groundwork for tuning the report.",
    dataset: {
      source:
        "vends.csv and machines.csv in the Unity Catalog volume northwindvol, in the northwind schema of the databricksprojects catalog.",
      structure:
        "vends has 14 columns (vend_id, ts, vend_date, machine_id, product_sku, category, qty, unit_price, amount, payment_type, temperature_c, slot, dwell_seconds, promo_flag). machines has 7 columns (machine_id, machine_name, location_type, area, lat, lon, installed_year).",
      fields: ["vend_id", "vend_date", "machine_id", "category", "qty", "unit_price", "amount"],
    },
    technologies: [
      "Databricks",
      "Serverless Compute",
      "Photon",
      "PySpark",
      "Spark SQL",
      "Delta Lake",
      "Unity Catalog",
      "Parquet",
    ],
    architecture: [
      { label: "CSV Files in a Volume", icon: "file", detail: "vends.csv, machines.csv" },
      { label: "Delta Tables", icon: "storage", detail: "vends, machines" },
      { label: "Filter and Select", icon: "validation", detail: "Pushdown, pruning" },
      { label: "Group By", icon: "transform", detail: "Shuffle between aggregates" },
      { label: "Join", icon: "spark", detail: "Broadcast hash join" },
      { label: "vends_by_date", icon: "storage", detail: "Partitioned by vend_date" },
    ],
    concepts: [
      "Reading a formatted physical plan with explain('formatted')",
      "Column pruning and filters in the Photon scan node",
      "A shuffle between a partial and a final aggregation",
      "Broadcast hash join chosen by default for a large table and a small one",
      "Partitioning a Delta table by date and inspecting it with DESCRIBE DETAIL",
      "Adaptive Query Execution (the initial plan reports isFinalPlan=false)",
    ],
    dataQualityTechniques: [
      "Column types inferred from the CSV with inferSchema and confirmed in the plan's ReadSchema",
      "Plan inspection with explain before running a query",
      "Table layout checked with DESCRIBE DETAIL",
    ],
    implementation: [
      "Pointed a notebook at the Unity Catalog volume northwindvol and read vends.csv and machines.csv with header=True and inferSchema=True.",
      "Saved each file as a Delta table with overwrite mode: databricksprojects.northwind.vends and databricksprojects.northwind.machines.",
      "Read both tables back with spark.read.table and printed the formatted plan for vends, a PhotonScan of all 14 columns.",
      "Filtered vends to machine M1004, selected vend_date and amount, and read the plan to see the filter and the columns the scan reads.",
      "Grouped vends by machine_id with a sum of amount and read the plan around the shuffle.",
      "Rewrote vends as the Delta table vends_by_date, partitioned by vend_date, and checked its layout with DESCRIBE DETAIL.",
      "Joined vends to machines on machine_id and read the plan to see which join strategy Spark chose.",
    ],
    screenshots: [
      {
        src: "/projects/Northwind/1.png",
        alt: "Notebook cells importing pyspark functions, then reading vends.csv and machines.csv from the northwindvol volume with header and inferSchema and saving each as a Delta table",
        caption: "Load: vends.csv and machines.csv are read from a Unity Catalog volume with header=True and inferSchema=True and saved as the Delta tables vends and machines",
      },
      {
        src: "/projects/Northwind/2.png",
        alt: "Notebook cell reading the vends and machines tables and printing the formatted plan for vends, a PhotonScan with a 14-column ReadSchema",
        caption: "Baseline plan: reading the vends table is a PhotonScan of all 14 columns, with typed columns such as qty int, amount double and promo_flag boolean",
      },
      {
        src: "/projects/Northwind/3.png",
        alt: "Plan for vends filtered to machine M1004 with vend_date and amount selected, showing a PhotonScan with DictionaryFilters and RequiredDataFilters and a three-column ReadSchema",
        caption: "Pruning and filters: filtering to machine M1004 and selecting two columns, the scan reads only three columns and carries the filter as DictionaryFilters and RequiredDataFilters",
      },
      {
        src: "/projects/Northwind/4.png",
        alt: "Plan for vends grouped by machine_id with a sum of amount, showing a PhotonGroupingAgg, a shuffle exchange sink and source, and a second PhotonGroupingAgg",
        caption: "Shuffle: grouping by machine_id gives an aggregate before the shuffle and another after it, and the scan reads only machine_id and amount",
      },
      {
        src: "/projects/Northwind/5.png",
        alt: "Cell writing vends partitioned by vend_date to the vends_by_date table, and a DESCRIBE DETAIL result with partitionColumns vend_date, 90 files and 31399793 bytes",
        caption: "Layout: vends is rewritten as a Delta table partitioned by vend_date; DESCRIBE DETAIL shows vend_date as the partition column, no clustering columns, 90 files and 31,399,793 bytes",
      },
      {
        src: "/projects/Northwind/6.png",
        alt: "Plan for joining vends to machines on machine_id, showing a PhotonBroadcastHashJoin with BuildRight and an executor broadcast of the machines table",
        caption: "Join: the default plan is a PhotonBroadcastHashJoin; the small machines table is broadcast and the large vends table is scanned without being shuffled",
      },
    ],
    transformations: [
      {
        title: "Land the CSV files as Delta tables",
        description:
          "Each CSV in the volume is read with its header and inferred types, then saved as a Delta table, so the plans that follow read Parquet through Delta instead of raw text.",
        language: "python",
        code: `Vol = '/Volumes/databricksprojects/northwind/northwindvol'

spark.read.csv(f"{Vol}/vends.csv", header=True, inferSchema=True) \\
    .write.mode('overwrite').saveAsTable('databricksprojects.northwind.vends')

spark.read.csv(f"{Vol}/machines.csv", header=True, inferSchema=True) \\
    .write.mode('overwrite').saveAsTable('databricksprojects.northwind.machines')`,
      },
      {
        title: "Filter and select, then read the plan",
        description:
          "Only three of the 14 columns appear in the scan's ReadSchema, and the machine filter is attached to the scan itself.",
        language: "python",
        code: `vends.filter(col("machine_id") == 'M1004') \\
     .select("vend_date", "amount") \\
     .explain("formatted")`,
      },
      {
        title: "Partition the table by date",
        description:
          "Writes vends as a Delta table with one partition folder per vend_date, so a query that filters on the date could skip the other folders.",
        language: "python",
        code: `vends.write.mode('overwrite') \\
     .partitionBy("vend_date") \\
     .saveAsTable('databricksprojects.northwind.vends_by_date')`,
      },
      {
        title: "Join the fact to the dimension",
        description:
          "With no hint, Spark chooses a broadcast hash join and builds on the right-hand machines table.",
        language: "python",
        code: `vends.join(machines, "machine_id").explain()`,
      },
    ],
    dataQuality: {
      schemaValidation:
        "Column types are inferred from the CSV with inferSchema=True, and the plans' ReadSchema confirms them (for example vend_date date, qty int, amount double, promo_flag boolean).",
    },
    learnings: [
      "Reading a Photon physical plan and finding the scan, the shuffle and the join in it",
      "Seeing column pruning in the scan's ReadSchema",
      "Recognising a shuffle as an aggregate-exchange-aggregate pattern",
      "Understanding why Spark broadcasts the small side of a join",
      "Checking how a table is laid out with DESCRIBE DETAIL",
    ],
    results: [
      "Filtering to one machine and selecting two columns makes the scan read 3 of the 14 columns.",
      "The group by plan has a partial aggregate before the shuffle and a final aggregate after it.",
      "The join between vends and machines is planned as a broadcast hash join, so the large table is not shuffled.",
      "vends_by_date is partitioned by vend_date, stored in 90 files totalling 31,399,793 bytes, with no clustering columns.",
    ],
    // TODO: add the classification of the 20 transformations as narrow or wide (verify three with explain()), a query on vends_by_date that filters on vend_date to show partition pruning, a liquid clustering comparison, a forced sort-merge join, the final adaptive plan and the query profile.
    // TODO: add the before and after plans for the tuned morning report, then set status to "complete".
    // github: "https://github.com/your-username/your-repo",
  },
    {
    slug: "aerosurf-blueguard-autoloader-delta-history",
    title: "AeroSurf BlueGuard: Auto Loader Ingestion and Delta History on Databricks",
    status: "in-progress",
    platform: "databricks",
    featured: true,
    summary:
      "A Databricks pipeline for a surf-hire safety platform. Inspection JSON files land in a Unity Catalog volume, Auto Loader streams them incrementally into a Bronze Delta table with an ingestion timestamp and source file name, and a Silver notebook sets up a history table with change data feed enabled and a view that feeds a slowly changing dimension (SCD Type 2) merge. Based on a Databricks bootcamp case study.",
    businessProblem:
      "In the bootcamp scenario, a surf-hire firm must decide which boards, wetsuits and jetskis are safe to put in the water, and pass a safety audit. Inspection files keep arriving, the inspection app adds fields over time, the auditor needs to know when each asset became unsafe, and a mistaken bulk update must be recoverable.",
    objective:
      "Ingest the inspection files incrementally and let the schema grow, keep a full history of each asset's condition and hire status, and have the change feed switched on before any mistake can happen, as the groundwork for recovery and audit evidence.",
    dataset: {
      source:
        "Inspection JSON files in the Inspection folder of the Unity Catalog volume blueguard, in the aerosurf schema of the databricksprojects catalog.",
      structure:
        "Each inspection record carries asset_id, beach, category, condition, hire_status, inspected_ts and, in newer files, defect_notes. Bronze adds an ingestion timestamp and the source file name, plus a _rescued_data column.",
      fields: ["asset_id", "beach", "category", "condition", "hire_status", "inspected_ts", "defect_notes"],
    },
    technologies: [
      "Databricks",
      "Auto Loader",
      "Structured Streaming",
      "PySpark",
      "Spark SQL",
      "Delta Lake",
      "Unity Catalog",
      "Change Data Feed",
    ],
    architecture: [
      { label: "Inspection JSON", icon: "file", detail: "Unity Catalog volume" },
      { label: "Auto Loader", icon: "ingestion", detail: "availableNow stream" },
      { label: "bronze_readings", icon: "bronze", layer: "bronze", detail: "Raw + ingest metadata" },
      { label: "incoming_records", icon: "transform", detail: "Two-row view for the merge" },
      { label: "Silver tables", icon: "silver", layer: "silver", detail: "History, change feed on" },
    ],
    concepts: [
      "Incremental file ingestion with Auto Loader, a checkpoint and a schema location",
      "A trigger with availableNow that processes new files and then stops",
      "Ingestion metadata (timestamp and source file name) added to each row",
      "Delta table history: streaming updates, a delete and a truncate recorded as versions",
      "SCD Type 2 history with a current-row flag and start and end dates",
      "Change data feed enabled at table creation",
      "A two-row view (a null key and an asset key) that feeds one MERGE",
    ],
    dataQualityTechniques: [
      "Schema location and checkpoint, so each run reads only new files",
      "A _rescued_data column that keeps values that do not fit the schema",
      "Ingestion timestamp and source file name on every Bronze row, for traceability",
      "Change data feed enabled on the history table before any bulk change",
    ],
    implementation: [
      "Created the Unity Catalog volume blueguard in the aerosurf schema, with folders for the inspection files (Inspection), the schema (schema) and the stream checkpoint (checkpoint).",
      "Wrote an Auto Loader stream (cloudFiles, JSON format) with a schema location that adds an ingestion timestamp and the source file name, writes with a checkpoint and the availableNow trigger, and saves to the Delta table bronze_readings.",
      "Displayed bronze_readings: the table carries defect_notes (null for older rows) and a _rescued_data column.",
      "Checked DESCRIBE HISTORY on bronze_readings: nine versions, made up of a CREATE TABLE, streaming updates on 27 and 29 November, a DELETE, and a TRUNCATE.",
      "In the Silver notebook, queried silver_asset_readings ordered by asset_id, which holds several inspections per asset.",
      "Truncated silver_asset_readings and created the view incoming_records, which unions every Bronze row under a null key with the rows that match an existing asset under their asset_id.",
      "Created silver_asset_status with is_current, start_date and end_date columns and change data feed switched on (delta.enableChangeDataFeed = true).",
      "Wrote a MERGE for the history table; its last execution failed and is still being fixed.",
    ],
    screenshots: [
      {
        src: "/projects/Aerosurf/1.png",
        alt: "Unity Catalog volume blueguard in the aerosurf schema with the folders Inspection, checkpoint and schema",
        caption: "Setup: the volume blueguard holds the Inspection folder for incoming files, a checkpoint folder for the stream and a schema folder for Auto Loader's schema location",
      },
      {
        src: "/projects/Aerosurf/2.png",
        alt: "Notebook cell with an Auto Loader readStream using cloudfiles, a JSON format, a schema location, an ingestion timestamp, a checkpoint location, the availableNow trigger and a write to bronze_readings",
        caption: "Ingestion: an Auto Loader stream reads the Inspection folder as JSON, adds an ingestion timestamp and the source file name, and writes to the Delta table bronze_readings with a checkpoint and the availableNow trigger",
      },
      {
        src: "/projects/Aerosurf/3.png",
        alt: "bronze_readings table showing asset_id, beach, category, condition, defect_notes, hire_status, inspected_ts and _rescued_data columns for Cronulla and Maroubra assets",
        caption: "Bronze result: bronze_readings holds the inspection rows, including the later defect_notes column (null for older rows) and a _rescued_data column",
      },
      {
        src: "/projects/Aerosurf/4.png",
        alt: "DESCRIBE HISTORY result for bronze_readings listing nine versions with operations CREATE TABLE, STREAMING UPDATE, DELETE and TRUNCATE",
        caption: "Delta history: bronze_readings has nine versions (0 to 8): CREATE TABLE, streaming updates, a DELETE, a TRUNCATE, then more streaming updates",
      },
      {
        src: "/projects/Aerosurf/5.png",
        alt: "silver_asset_readings ordered by asset_id, showing several inspections per asset with condition, hire_status and inspected_ts",
        caption: "Silver readings: silver_asset_readings holds several inspections for each asset, with dated condition and hire status",
      },
      {
        src: "/projects/Aerosurf/6.png",
        alt: "SQL cells truncating silver_asset_readings and creating the view incoming_records as a union of null-key rows and asset-key rows",
        caption: "Merge input: after a truncate, the view incoming_records unions all Bronze rows under a null key with matching rows under their asset_id, the two-row pattern for an SCD2 merge",
      },
      {
        src: "/projects/Aerosurf/7.png",
        alt: "CREATE TABLE for silver_asset_status with is_current, start_date and end_date and change data feed enabled, followed by a MERGE cell marked Last execution failed",
        caption: "History table: silver_asset_status is created with is_current, start_date and end_date and change data feed enabled; the first MERGE below it failed on its last run and is being fixed",
      },
    ],
    transformations: [
      {
        title: "Ingest inspection files incrementally with Auto Loader",
        description:
          "The stream reads only files it has not seen (tracked by the checkpoint), adds an ingestion timestamp and the source file name, and stops after processing what has arrived.",
        language: "python",
        code: `schema_loc = "/Volumes/databricksprojects/aerosurf/blueguard/schema/"
vol_loc = "/Volumes/databricksprojects/aerosurf/blueguard/Inspection"
checkpoint_loc = "/Volumes/databricksprojects/aerosurf/blueguard/checkpoint"

(spark.readStream.format("cloudfiles")
    .option("cloudFiles.format", "json")
    .option("cloudfiles.schemaLocation", schema_loc)
    .load(vol_loc)
    .withColumn("Injested_at", current_timestamp())
    .select("*", "_metadata.file_name")
    .writeStream
    .option("checkpointLocation", checkpoint_loc)
    .trigger(availableNow=True)
    .table("databricksprojects.aerosurf.bronze_readings"))`,
      },
      {
        title: "Create the history table with change data feed on",
        description:
          "The SCD2 target tracks whether a row is current and when it started and ended. Change data feed is enabled when the table is created, so later row-level changes are recorded.",
        language: "sql",
        code: `create table if not exists databricksprojects.aerosurf.silver_asset_status
(asset_id string, beach string, category string, condition string,
 hire_status string, inspected_ts timestamp, is_current boolean,
 start_date timestamp, end_date timestamp)
TBLPROPERTIES (delta.enableChangeDataFeed = true)`,
      },
      {
        title: "Build the two-row input view for the merge",
        description:
          "Each source row appears once under a null key (so it can be inserted as a new version) and, if the asset already exists, once under its asset_id (so the current row can be matched and closed).",
        language: "sql",
        code: `create or replace view databricksprojects.aerosurf.incoming_records as
select * from (
  SELECT null merge_key, s.* FROM databricksprojects.aerosurf.bronze_readings s
  UNION ALL
  SELECT s.asset_id as merge_key, s.* FROM databricksprojects.aerosurf.bronze_readings s
  inner join databricksprojects.aerosurf.silver_asset_readings t on s.asset_id = t.asset_id)`,
      },
    ],
    dataQuality: {
      schemaValidation:
        "Auto Loader keeps a schema in the schema location, and the Bronze table gained a defect_notes column (null for rows from older files) plus a _rescued_data column.",
      nullHandling:
        "Rows from files that predate the defect_notes field read null for it.",
    },
    learnings: [
      "Ingesting files incrementally with Auto Loader, a checkpoint and the availableNow trigger",
      "Recording source file name and ingestion time on every Bronze row",
      "Reading Delta history to see streaming updates, a delete and a truncate as versions",
      "Setting up an SCD2 table and enabling change data feed at creation",
    ],
    results: [
      "bronze_readings has nine Delta versions (0 to 8), including streaming updates on 27 and 29 November.",
      "The aerosurf schema holds four tables and views: bronze_readings, incoming_records, silver_asset_readings and silver_asset_status.",
    ],
    // TODO: fix the MERGE (see the notes), then show the history of an asset across runs.
    // TODO: add the simulated 4 AM bulk UPDATE, the change-feed read (table_changes), the RESTORE, and the deep clone of the corrupted version, then set status to "complete".
    // github: "https://github.com/your-username/your-repo",
  },
      {
    slug: "nordicstream-ad-quality-scoring",
    title: "NordicStream: Ad Quality Scoring Rules on Databricks",
    status: "in-progress",
    platform: "databricks",
    featured: true,
    summary:
      "A Databricks notebook that scores advertising assets against two business rules, a review score check and an animation length check. A CSV of 4,000 assets is loaded into a Delta table with a declared schema, each rule is a function that returns a status, and a decorator announces when the checks start and finish without touching the rules. Based on a Databricks bootcamp case study.",
    businessProblem:
      "In the bootcamp scenario, an advertising exchange checks every submitted asset before it can run. The checks were done by hand, which stops working at about four thousand assets a day. The rules belong to the Ad Quality team, who change the thresholds and read the implementation themselves, and the exchange is about to open to self-serve advertisers and grow to tens of millions of assets a day.",
    objective:
      "Apply both rules to every row of bronze_ad_quality and produce the two status columns exactly as specified, written so that a third rule can be added without editing the first two, the part that walks the queue, or the logging, and so that someone who owns the thresholds can find and change them.",
    dataset: {
      source:
        "bronze_ad_quality.csv in the Unity Catalog volume nordicstreamvol (catalog databricksprojects, schema nordicstream), loaded into the Delta table bronze_ad_quality.",
      structure:
        "Three columns: ad_asset_id (string), review_score (double) and animation_seconds (integer). The file carries no types, so they are declared. The table holds 4,000 rows, one per asset submitted.",
      fields: ["ad_asset_id", "review_score", "animation_seconds"],
    },
    technologies: [
      "Databricks",
      "Serverless Compute",
      "Python",
      "PySpark",
      "Delta Lake",
      "Unity Catalog",
    ],
    architecture: [
      { label: "bronze_ad_quality.csv", icon: "file", detail: "Unity Catalog volume" },
      { label: "bronze_ad_quality", icon: "bronze", layer: "bronze", detail: "4,000 rows, declared schema" },
      { label: "check_review", icon: "validation", detail: "PASS, REVIEW, REJECT" },
      { label: "check_animation", icon: "validation", detail: "PASS, REVIEW" },
      { label: "check_logging", icon: "transform", detail: "Decorator, outside the rules" },
    ],
    concepts: [
      "Declaring a schema for a CSV that carries no types",
      "Verifying a load with a row count, the schema and a sample of rows",
      "Business rules written as functions that return a status instead of printing it",
      "A decorator that adds logging around a function without changing its logic",
      "Collecting a DataFrame into Python rows to apply row-by-row rules (suitable at this volume)",
    ],
    dataQualityTechniques: [
      "Schema declared (string, double, integer) instead of inferred from the CSV",
      "Row count, printSchema and a three-row sample checked right after the load",
      "Sample rows A101 to A103 compared with the expected outputs in the case study",
    ],
    implementation: [
      "Set the catalog (databricksprojects), schema (nordicstream) and volume (nordicstreamvol), built the path to bronze_ad_quality.csv and the target table name, and started with CREATE CATALOG IF NOT EXISTS.",
      "Declared a three-field schema (ad_asset_id as string, review_score as double, animation_seconds as integer), read the CSV with a header and that schema, and wrote it as the Delta table bronze_ad_quality in overwrite mode.",
      "Verified the load: read the table back, printed the row count (4,000) and the schema, and displayed the first three rows (A101, A102 and A103).",
      "Read the table into a DataFrame and displayed it to inspect the assets and their values.",
      "Collected the DataFrame into a Python list of rows and printed the first review score (0.91).",
      "Defined check_review (PASS, REVIEW or REJECT from the review score) and check_animation (PASS or REVIEW from the animation length), each returning its status.",
      "Defined a check_logging decorator that prints Check started before and Check completed after a function runs, and returns the function's result.",
      "Wrote check_nordic, decorated with check_logging, which walks the first ten rows, applies both rules to each and prints the two statuses, then ran it.",
    ],
    screenshots: [
      {
        src: "/projects/Nordic/1.png",
        alt: "Notebook setup cell with a description of the setup, then variables for the catalog databricksprojects, schema nordicstream, volume nordicstreamvol, the CSV path and the target table, followed by CREATE CATALOG IF NOT EXISTS",
        caption: "Setup: the catalog, schema and volume names are set once, the paths to bronze_ad_quality.csv and the target table are built from them, and the cell starts by creating the catalog if it does not exist",
      },
      {
        src: "/projects/Nordic/2.png",
        alt: "Cell declaring a schema with ad_asset_id as string, review_score as double and animation_seconds as integer, reading the CSV with a header and that schema, and writing it to the table in overwrite mode",
        caption: "Load: the CSV carries no types, so a three-field schema is declared instead of inferred, and the file is saved as the Delta table bronze_ad_quality",
      },
      {
        src: "/projects/Nordic/3.png",
        alt: "Verify cell output showing the volume path, rows 4000, the schema of ad_asset_id string, review_score double and animation_seconds integer, and the first three rows A101, A102 and A103",
        caption: "Verification: the table holds 4,000 rows with the declared column types, and the first rows are A101 (0.91, 5), A102 (0.62, 18) and A103 (0.38, 25)",
      },
      {
        src: "/projects/Nordic/4.png",
        alt: "Cell reading the table into a DataFrame and displaying it, with a table of ad_asset_id, review_score and animation_seconds for rows 82 to 94",
        caption: "Inspect: the table is read back into a DataFrame and displayed, with the asset id, review score and animation length for each row (rows 82 to 94 shown)",
      },
      {
        src: "/projects/Nordic/5.png",
        alt: "Cell collecting the DataFrame into a list x and printing it, showing a long list of Row objects with ad_asset_id, review_score and animation_seconds",
        caption: "Collect: df.collect() turns the 4,000 rows into a Python list that the rule functions can walk through",
      },
      {
        src: "/projects/Nordic/6.png",
        alt: "A cell printing the first review score 0.91, and a cell defining check_review with thresholds 0.80 and 0.50 and check_animation with a threshold of 15 seconds, each returning a status",
        caption: "Rules: check_review returns PASS, REVIEW or REJECT from the review score, and check_animation returns PASS or REVIEW from the animation length; each returns its answer instead of printing it",
      },
      {
        src: "/projects/Nordic/7.png",
        alt: "check_logging decorator that prints Check started, calls the function, prints Check completed and returns the result, above check_nordic decorated with check_logging that loops over ten rows",
        caption: "Logging: the check_logging decorator prints Check started and Check completed around a function and returns its result, so logging stays outside the business rules",
      },
      {
        src: "/projects/Nordic/8.png",
        alt: "Run output with Check started, ten lines of check_status and animation_status results such as PASS and PASS, REVIEW and REVIEW, REJECT and REVIEW, then Check completed",
        caption: "Run: the first ten assets are scored; A101 gives PASS and PASS, A102 gives REVIEW and REVIEW and A103 gives REJECT and REVIEW, matching the expected sample output",
      },
    ],
    transformations: [
      {
        title: "Load the CSV with a declared schema",
        description:
          "The file carries no types of its own, so the three columns are declared as string, double and integer rather than inferred, and the result is saved as a Delta table.",
        language: "python",
        code: `schema = StructType([
    StructField("ad_asset_id",       StringType(),  False),
    StructField("review_score",      DoubleType(),  False),
    StructField("animation_seconds", IntegerType(), False),
])

df = (spark.read
      .option("header", True)
      .schema(schema)
      .csv(CSV_PATH))

df.write.mode("overwrite").saveAsTable(TABLE)`,
      },
      {
        title: "The two rules, each returning a status",
        description:
          "Rule one maps the review score to PASS, REVIEW or REJECT and rule two maps the animation length to PASS or REVIEW. Neither rule knows about the other, and both hand their answer back to the caller.",
        language: "python",
        code: `def check_review(x):
    if x > 0.80:
        score_status = "PASS"
    elif x >= 0.50:
        score_status = "REVIEW"
    else:
        score_status = "REJECT"
    return score_status

def check_animation(x):
    if x <= 15:
        animation_status = "PASS"
    elif x > 15:
        animation_status = "REVIEW"
    # (an else branch follows in the notebook; it is cut off in the screenshot)
    return animation_status`,
      },
      {
        title: "Logging added by a decorator",
        description:
          "The decorator prints Check started and Check completed around whatever function it wraps and returns that function's result. The logging lives in its own function, so the rules do not contain it.",
        language: "python",
        code: `def check_logging(function_name):
    def logged_func(value):
        print('Check started')
        result = function_name(value)
        print('Check completed')
        return result
    return logged_func

@check_logging
def check_nordic(x):
    for i in x[0:10]:
        review = check_review(i["review_score"])
        animation = check_animation(i["animation_seconds"])
        print('check_status -*->', review, '-', 'animation_status --*->', animation)

check_nordic(x)`,
      },
    ],
    dataQuality: {
      schemaValidation:
        "The three columns are declared as string, double and integer, and printSchema on the saved table confirms them.",
      dataValidation:
        "After the load, the table was read back with a row count of 4,000 and its first three rows (A101, A102, A103) were displayed. The scored output for those three assets matches the expected sample in the case study (PASS/PASS, REVIEW/REVIEW, REJECT/REVIEW).",
    },
    learnings: [
      "Declaring a schema for a CSV instead of inferring types",
      "Verifying a load with a row count, the schema and a sample",
      "Writing rules as functions that return a value, so the caller decides what to do with it",
      "Adding cross-cutting behaviour such as logging with a decorator instead of editing the rules",
    ],
    results: [
      "bronze_ad_quality loaded 4,000 rows with the declared schema (string, double, integer).",
      "A101, A102 and A103 score PASS/PASS, REVIEW/REVIEW and REJECT/REVIEW, matching the expected sample output.",
      "The first ten assets (A101 to A110) were scored by both rules in one logged run.",
    ],
    // TODO: score all 4,000 assets (the run covers only the first ten) and keep both status columns in a table or DataFrame.
    // TODO: add the count of assets per status for each rule.
    // TODO: move the thresholds (0.80, 0.50, 15) to one place, and decide how exactly 0.80 should be treated (the brief says 0.80 and above passes, while the code tests x > 0.80).
    // TODO: add the Approach Two notebook (large volume), your answers to the five questions, and the two sentences about what you would do differently, then set status to "complete".
    // github: "https://github.com/your-username/your-repo",
  },
    {
    slug: "continental-power-markets-data-trust-pipeline",
    title: "Continental Power Markets: A Rule-Driven Data Trust Pipeline on Databricks",
    status: "in-progress",
    platform: "databricks",
    featured: true,
    summary:
      "A Databricks pipeline that checks whether energy transaction data can be trusted, not just loaded. CSV files land unchanged in a Bronze table, data quality rules held in a table are applied as one Boolean column each to split accepted from rejected records in Silver, only accepted records are aggregated into Gold, processed files are archived, and a four-task job runs the chain. Based on a Databricks bootcamp case study.",
    businessProblem:
      "In the bootcamp scenario, a European power market clearinghouse received producer CSV files that loaded without error and had the correct types, yet it settled a payment for 500 MWh of solar generation timestamped just after midnight. Nothing between the file and the payment asked whether solar generation at midnight was possible, so loading data and trusting data had been treated as the same thing.",
    objective:
      "Build a three-layer pipeline that asks whether data can be believed: land files unchanged in Bronze, apply business rules that live in a table (not in the code) to split accepted from rejected records in Silver, and aggregate only accepted records in Gold, so that a new rule is a row in a table.",
    dataset: {
      source:
        "CSV files in the incoming folder of the Unity Catalog volume Continental_files (catalog databricksprojects, schema continental), plus dq_rules.csv in the same volume.",
      structure:
        "Transactions have six columns: transaction_id, producer, country and energy_type (strings), kwh (double) and transaction_ts (timestamp), 166 rows in Bronze_energy. The rules table has rule_id, rule_name and condition (strings) and active (boolean), with 15 rules of which 14 are active.",
      fields: ["transaction_id", "producer", "country", "energy_type", "kwh", "transaction_ts"],
    },
    technologies: [
      "Databricks",
      "Serverless Compute",
      "PySpark",
      "Spark SQL",
      "Delta Lake",
      "Unity Catalog",
      "Databricks Jobs",
      "Python",
    ],
    architecture: [
      { label: "Incoming CSV Files", icon: "file", detail: "Unity Catalog volume" },
      { label: "Bronze_energy", icon: "bronze", layer: "bronze", detail: "As received, bad rows included" },
      { label: "dq_rules", icon: "quality", detail: "Rules held as data" },
      { label: "Silver Accepted / Rejected", icon: "silver", layer: "silver", detail: "One Boolean column per rule" },
      { label: "Gold_energy", icon: "gold", layer: "gold", detail: "Accepted records only" },
      { label: "Archive", icon: "storage", detail: "Processed files moved" },
    ],
    concepts: [
      "Data quality rules stored in a table and applied by a loop, not hardcoded",
      "One Boolean column per rule, so a rejected row carries its own reasons",
      "Splitting accepted and rejected records instead of dropping bad ones",
      "A declared schema for both the rules file and the transaction files",
      "Treating a null rule result as a failure",
      "Aggregating only validated data in Gold",
      "A four-task job that runs Bronze, Silver, Gold and archive in order",
    ],
    dataQualityTechniques: [
      "Rules read from the dq_rules table; the 14 active rules are applied and the inactive one (R-115) is skipped",
      "Rejected rows are kept in Silver_rejected with a true/false column for every rule",
      "Null results count as failures (coalesce to false)",
      "Declared schemas for the rules file and the transaction files",
      "Gold built only from Silver_accepted",
    ],
    implementation: [
      "Created the catalog, schema and volume with CREATE ... IF NOT EXISTS and set the path to dq_rules.csv in the Continental_files volume.",
      "Read dq_rules.csv with an explicit four-column schema (rule_id, rule_name and condition as strings, active as boolean) and saved it as the table dq_rules.",
      "In the Bronze notebook, declared the six-column transaction schema, listed the incoming folder, read every CSV in it with the header and that schema, and saved the result as the table Bronze_energy.",
      "In the Silver notebook, read Bronze_energy and the rules table, collected the rules to the driver, and looped over the active ones, adding a Boolean column named after each rule id with expr(condition).",
      "Built Silver_accepted by filtering on each active rule column being True, and wrote it as a table.",
      "Built Silver_rejected by combining every active condition with AND, each wrapped in coalesce(..., false), and keeping the rows that fail; wrote it as a table.",
      "In the Gold notebook, read Silver_accepted, grouped by producer and energy type, summed kwh, converted it to MWh, counted the transactions and wrote the result as Gold_energy.",
      "Wrote an archive notebook that lists the incoming folder, skips folders and moves each file to the Archive folder with dbutils.fs.mv.",
      "Created the job Continental Pipeline with four serverless notebook tasks in sequence (Bronze_continental, Silver_continental, Continental_gold, Archival_files) and ran it manually.",
    ],
    screenshots: [
      {
        src: "/projects/Continental/1.png",
        alt: "Notebook cell setting the catalog, volume and schema names, building the path to dq_rules.csv and running CREATE CATALOG, SCHEMA and VOLUME IF NOT EXISTS",
        caption: "Setup: the notebook creates the catalog, schema and volume if they do not exist and builds the path to dq_rules.csv in the Continental_files volume",
      },
      {
        src: "/projects/Continental/2.png",
        alt: "Cell defining a four-column schema for the rules file, reading dq_rules.csv into a DataFrame, saving it as a table and displaying the first rules R-101 and R-102",
        caption: "Rules table: dq_rules.csv is read with a declared four-column schema (active as a boolean) and saved as the table dq_rules; the first rows are R-101 Transaction ID Required and R-102 Producer Required",
      },
      {
        src: "/projects/Continental/3.png",
        alt: "Cell declaring a six-column transaction schema, listing the incoming folder and reading its CSV files with the schema into the Bronze_energy table",
        caption: "Bronze load: the six-column schema is declared (kwh as double, the timestamp as TimestampType), the incoming folder is listed, and all CSV files in it are read and saved as the table Bronze_energy",
      },
      {
        src: "/projects/Continental/4.png",
        alt: "Bronze_energy table with 166 rows including a null timestamp for TXN00011, a null producer for TXN00012 and a kwh of minus 100",
        caption: "Bronze result: 166 rows as received, including TXN00011 with a null timestamp and TXN00012 with a null producer and a kwh of -100",
      },
      {
        src: "/projects/Continental/5.png",
        alt: "Silver notebook cell reading the Bronze_energy table and displaying transaction_id, producer, country, energy_type, kwh and transaction_ts",
        caption: "Silver start: the Bronze_energy table is read into a DataFrame, ready for validation",
      },
      {
        src: "/projects/Continental/6.png",
        alt: "Cell reading dq_rules, collecting the rules and looping over active ones to add a column per rule with expr, with the printed rule list showing R-101 to R-114 active and R-115 inactive",
        caption: "Rules as data: the rules table is collected into Python and, for each active rule, a Boolean column named after the rule id is added; the printed list shows R-101 to R-114 active and R-115 inactive",
      },
      {
        src: "/projects/Continental/7.png",
        alt: "Table of 166 rows with a true or false column for each rule such as R-101, R-102 and R-103, where the row with a null producer shows false for R-102",
        caption: "Rule results: every row now carries a true/false column per rule (166 rows); the row with a null producer shows R-102 as false",
      },
      {
        src: "/projects/Continental/8.png",
        alt: "Cell looping over the rules and filtering the DataFrame on each active rule column being True, then saving the result as Silver_accepted",
        caption: "Accepted: a loop filters on each active rule column being True and the result is written to the table Silver_accepted",
      },
      {
        src: "/projects/Continental/9.png",
        alt: "Silver_accepted result with 131 rows and the rule columns R-101 to R-104 all true",
        caption: "Accepted result: 131 rows pass every active rule, shown with their rule columns",
      },
      {
        src: "/projects/Continental/10.png",
        alt: "Cell combining the active rule conditions with AND using coalesce to false, filtering the rows that fail, and saving them as Silver_rejected, with rejected rows such as TXN00011, TXN00012, TXN00013 and TXN00019",
        caption: "Rejected: the active conditions are combined with AND, each wrapped in coalesce(..., false) so nulls count as failures, and rows that fail are written to Silver_rejected; the rows shown include a null timestamp, a null producer, a solar record at 04:50 and a 15,000 kWh record",
      },
      {
        src: "/projects/Continental/11.png",
        alt: "Gold notebook cell reading Silver_accepted, grouping by producer and energy type, summing kwh, computing megawatt hours, counting transactions and writing Gold_energy",
        caption: "Gold: Silver_accepted is grouped by producer and energy type, with total_kwh, total_mwh (kWh divided by 1,000) and transaction_count, and written to Gold_energy",
      },
      {
        src: "/projects/Continental/12.png",
        alt: "Gold_energy table with 43 rows showing producer, energy_category, total_kwh, total_mwh and transaction_count",
        caption: "Gold result: 43 rows of totals per producer and energy category, built only from accepted records",
      },
      {
        src: "/projects/Continental/13.png",
        alt: "Archive notebook that lists the incoming folder, skips folders and moves each file to the Archive folder with dbutils.fs.mv",
        caption: "Archive: the notebook loops over the incoming folder, skips directories and moves each file to the Archive folder with dbutils.fs.mv (the output below the cell is from an earlier run)",
      },
      {
        src: "/projects/Continental/14.png",
        alt: "Job Continental Pipeline showing four serverless tasks in sequence: Bronze_continental, Silver_continental, Continental_gold and Archival_files",
        caption: "Job: Continental Pipeline runs four serverless notebook tasks in order: Bronze, Silver, Gold, then Archival_files",
      },
      {
        src: "/projects/Continental/15.png",
        alt: "Job run history chart with three green runs and a table listing succeeded manual runs of 1m 20s on 12 December and 46s on 11 December, with the Archival_files task appearing only in the latest run",
        caption: "Run history: all runs succeeded, including 1m 20s on 12 December and 46s on 11 December; the Archival_files task appears only in the most recent run",
      },
    ],
    transformations: [
      {
        title: "Apply the rules as data",
        description:
          "The active rules are read from the dq_rules table and each one becomes a Boolean column named after its rule id, so adding a rule means adding a row to the table, with no change to this code.",
        language: "python",
        code: `df = spark.read.table("databricksprojects.continental.dq_rules")
rules_df = df.collect()

for i in rules_df:
    if i["active"]:
        silver_df = silver_df.withColumn(i["rule_id"], expr(i["condition"]))`,
      },
      {
        title: "Keep only the records that pass every active rule",
        description:
          "Each active rule column is used as a filter, so a record reaches Silver_accepted only if every active rule returned true. A null result is filtered out as well.",
        language: "python",
        code: `Silver_accepted = silver_df
for i in rules_df:
    if i["active"]:
        Silver_accepted = Silver_accepted.filter(col(i["rule_id"]) == True)

Silver_accepted.write.mode("overwrite").saveAsTable("databricksprojects.continental.Silver_accepted")`,
      },
      {
        title: "Keep the rejected records and their reasons",
        description:
          "All active conditions are joined with AND, each wrapped in coalesce so a null result counts as false. Rows that fail are written to Silver_rejected with the rule columns kept, so each carries the reason it was held back.",
        language: "python",
        code: `active_rules = [i for i in df.collect() if i["active"]]
combined = " AND ".join(f"coalesce(({r['condition']}), false)" for r in active_rules)

Silver_rejected = silver_df.filter(~expr(combined)) if combined else silver_df.limit(0)
Silver_rejected.write.mode("overwrite").saveAsTable("databricksprojects.continental.Silver_rejected")`,
      },
      {
        title: "Aggregate accepted records into Gold",
        description:
          "Gold reads only Silver_accepted and totals the energy per producer and energy type, with a megawatt-hour figure and a transaction count.",
        language: "python",
        code: `gold_df = spark.read.table("databricksprojects.continental.Silver_accepted")

gold_energy = (gold_df.groupBy("producer", "energy_type")
    .agg(sum(col("kwh")).alias("total_kwh"),
         round(sum(col("kwh") / 1000), 2).alias("total_mwh"),
         count("transaction_id").alias("transaction_count"))
    .withColumnRenamed("energy_type", "energy_category"))

gold_energy.write.mode("overwrite").saveAsTable("databricksprojects.continental.Gold_energy")`,
      },
      {
        title: "Move processed files to the archive",
        description:
          "Every file in the incoming folder is moved to the Archive folder, so the next run does not read it again and the original files stay available.",
        language: "python",
        code: `source  = '/Volumes/databricksprojects/continental/continental_files/incoming/'
archive = '/Volumes/databricksprojects/continental/continental_files/Archive/'

for file in dbutils.fs.ls(source):
    if not file.name.endswith('/'):
        target_path = f"{archive.rstrip('/')}/{file.name}"
        dbutils.fs.mv(file.path, target_path)`,
      },
    ],
    dataQuality: {
      nullHandling:
        "The accepted filter keeps only rows where every active rule column is true, and the rejected filter wraps each condition in coalesce(..., false), so a null result counts as a failure.",
      invalidRecords:
        "Records such as a null producer, a negative kWh value, a missing timestamp, a solar record timestamped at 04:50 and a 15,000 kWh record are excluded from Silver_accepted.",
      schemaValidation:
        "Both the rules file and the transaction files are read with a declared schema (kwh as double, the timestamp as TimestampType, active as boolean) instead of inferred types.",
      dataValidation:
        "Fourteen of the fifteen rules are active; R-115 is inactive and skipped. Each rule's result is stored as its own true/false column.",
      quarantine:
        "Rejected rows are written to the table Silver_rejected with every rule column kept, so each row carries the reason it was held back.",
    },
    learnings: [
      "Keeping business rules in a table so that a new rule does not change the pipeline code",
      "Turning each rule into a Boolean column so rejected rows explain themselves",
      "Treating null rule results as failures",
      "Building Gold only from validated data",
      "Running Bronze, Silver, Gold and an archive step as one ordered job",
    ],
    results: [
      "Bronze_energy loaded 166 rows, including rows with a null producer, a negative kWh value and a missing timestamp.",
      "Silver_accepted holds 131 rows that pass every active rule, so 35 of the 166 rows did not pass (166 minus 131; the case study brief also gives 35 failing records).",
      "Gold_energy holds 43 rows of totals per producer and energy category.",
      "The four-task Continental Pipeline job succeeded on every run shown (1m 20s on 12 December and 46s on 11 December).",
    ],
    // TODO: show the Silver_rejected row count and which rules failed most often, then add it to results.
    // TODO: demonstrate the "sixteenth rule": insert a row into dq_rules, rerun the job and show that no code changed.
    // TODO: fix the items in the notes (Bronze append, energy_category Solar or Other, the Coal row in Gold), recapture screenshots 3, 12 and 13, then set status to "complete".
    // github: "https://github.com/your-username/your-repo",
  },
];
