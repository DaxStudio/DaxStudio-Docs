---
title: Getting Connected
sidebar_position: 1
---

There are several different connection options in DAX Studio. The following guide describes the data sources that you can connect to.

- [Power Pivot](#connecting-to-power-pivot-in-excel)
- [Power BI Desktop](#connecting-to-power-bi-desktop) 
- [SSDT](#connecting-to-ssdt-sql-server-developer-tools)
- [Analysis Services](#connecting-to-analysis-services)
- [Azure Analysis Services](#connecting-to-azure-analysis-services)
- [Power BI XMLA endpoint](#connecting-to-power-bi-premium-xmla-endpoint)

## Connecting to Power Pivot in Excel

This is the only data source that has a requirement on the way in which DAX Studio is launched. To connect to a Power Pivot data model in Excel, you **must** have the DAX Studio Excel add-in installed and you **must** launch DAX Studio from the add-in ribbon in Excel.

When you launch DAX Studio from the Excel add-in and the active workbook contains a Power Pivot model, you will see the following option enabled and selected by default.

![](connect-powerpivot.png)

When you launch DAX Studio any other way, the Power Pivot option is disabled.


## Connecting to Power BI Desktop

There are two ways to connect to Power BI Desktop:

1. If you have installed DAX Studio with the default **All Users** option, the installer registers DAX Studio with Power BI Desktop as an external tool. You should see a DAX Studio icon in the **External tools** tab in the Power BI Desktop ribbon. If you launch DAX Studio from there, it opens with a connection already established to the data model in Power BI Desktop.

2. If you launch DAX Studio while Power BI Desktop is running, you can see a list of the open Power BI files in the **Power BI / SSDT Model** option and connect to your file that way.

:::info[You cannot connect to reports using **Live Connections** when using option 2. When you use Option 1 the **External Tools** option knows about the Live Connection and sends through the connection details for the underlying Live Connection.]
:::

![](connect-powerbi.png)

## Connecting to SSDT (SQL Server Developer Tools)

The SSDT option works if you are using the internal workspace option. In this scenario SSDT is similar to Power BI Desktop in that it launches a private version of the tabular engine in the background which we can then connect to. The only main difference between SSDT and Power BI Desktop is that we can only "see" the solution name, not the project name. So if you have multiple tabular models in a single solution you will see multiple entries with the same name, one for each project in the solution. 



## Connecting to Analysis Services

To connect to an Analysis Services instance, enter the instance name in the server option in the connection dialog.

![](connect-server.png)

<span id="azureas"></span>

## Connecting to Azure Analysis Services

To connect to Azure Analysis Services, enter the name of your instance in the server option in the connection dialog. This is typically a string starting with `asazure://`.

![](connect-azureas.png)

## Connecting to Power BI Premium XMLA Endpoint

To connect to Power BI Premium XMLA endpoints, enter the name of your instance in the server option in the connection dialog. This is typically a string starting with `powerbi://`, which you can usually copy from the Premium tab in the workspace settings or from the settings for a given dataset.

![](connect-powerbi-xmla.png)
