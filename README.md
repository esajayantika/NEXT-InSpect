# InSpect
## Introduction

InSpect (Inventory Inspection) is a decision support application designed as a validation layer for finalized stock count data. It analyzes inventory variances, categorizes potential discrepancies, and highlights specific findings that require further attention before stock adjustments are processed.

## Overview

The application was developed to address discrepancies between finalized stock count data and actual inventory conditions. During field verification, these discrepancies were often traced to human errors, such as overlooked corrections or incorrect item verification, and in some cases, potential data manipulation at audited stores.

The verification process between Inventory Control Officers and field personnel could become time-consuming, making it difficult to establish data accuracy and reliability before adjustments were made.

InSpect was built to serve as a final validation layer at the operational level, helping identify and categorize inventory discrepancies before the verified results are escalated to Head Office for system adjustments.

## Preview

**Dashboard**

<img width="500" alt="inspect" src="https://github.com/user-attachments/assets/8207734b-f4ec-4d2c-aaf3-7eb0d7aa2e18" />

## Key Features

- **CSV Data Import:** Allows users to upload finalized stock count data in CSV format through the Data menu for further analysis.

- **Automated Variance Analysis:** Generates detailed reports based on uploaded data, identifying inventory discrepancies and providing specific reasons why each variance requires attention.

- **Variance Summary Dashboard:** Presents an overview of inventory discrepancies, including summary counts grouped by their respective categories.

- **Priority Findings:** Highlights the top inventory discrepancies that require the most attention, ranked by the number of triggered validation flags.

## Tech Stack
- Next.js
- React
- TypeScript
- Tailwind
- Papaparse
- React-dropzone
- Bootstrap icons

## Author
- Github : https://github.com/esajayantika
- Linkedin : https://linkedin.com/in/i-putu-esa-jayantika
