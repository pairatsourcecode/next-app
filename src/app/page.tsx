"use client";
import theme from "@/theme/theme";
import {
  Box,
  Container,
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
} from "@mui/material";
import React, { InputHTMLAttributes, useEffect, useState } from "react";
import axios from "axios";

export default function Home() {
  const [valueSearch, setValueSearch] = useState<string>("");
  const [dataRow, setDataRow] = useState<any>([]);
  const [tempData, setTempData] = useState<any>([]);

  const fetchData = async (): Promise<void> => {
    const response = await axios.get(
      `https://jsonplaceholder.typicode.com/users`
    );
    // console.log("response", response);

    if (response.status == 200) {
      setDataRow(response.data);
      setTempData(response.data);
    }
  };

  const handlerKeyDowm = (event: React.KeyboardEvent<HTMLInputElement>) => {
    // console.log("keydown", event);
  };

  const handlerChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    // console.log("change", event);
    // console.log(event.target.value);

    let valFilter = event.target.value;

    let dataBySearch = [];

    if (valFilter) {
      dataBySearch = dataRow.filter((obj: any) => {
        let strName: string = obj.name;
        let strEmail: string = obj.email;
        if (
          strName.toLowerCase().startsWith(valFilter.toLowerCase()) ||
          strEmail.toLowerCase().startsWith(valFilter.toLowerCase())
        ) {
          return obj;
        }
      });
    } else {
      dataBySearch = [...tempData];
    }

    setDataRow(dataBySearch);
    setValueSearch(event.target.value);
  };

  useEffect(() => {
    // console.log("init");
    fetchData();
  }, []);

  function calculateDiscountedPrice(price: number, discount: number): number {
    if (discount > 0 && discount < 100) {
      return price - price * (discount / 100);
    }
    return price;
  }

  return (
    <Grid container spacing={2}>
      <Grid size={12}>
        <Paper
          elevation={2}
          sx={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            padding: 2,
          }}
        >
          <Grid
            size={12}
            sx={{
              marginBottom: 2,
            }}
          >
            <Grid size={6}>
              <TextField
                id={"search"}
                name={"search"}
                value={valueSearch}
                onChange={handlerChange}
                onKeyDown={handlerKeyDowm}
                placeholder={"Search name or email"}
                size={"small"}
                variant={"outlined"}
                fullWidth
              />
            </Grid>
            <Grid size={6}></Grid>
          </Grid>

          <Grid size={12}>
            <TableContainer component={Paper}>
              <Table aria-label="simple table">
                <TableHead>
                  <TableRow>
                    <TableCell align={"center"} width={"50%"} component={"th"}>
                      Name
                    </TableCell>
                    <TableCell align={"center"} width={"50%"} component={"th"}>
                      Email
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {dataRow.length > 0 ? (
                    dataRow.map((row: any, i_row: number) => (
                      <TableRow key={i_row}>
                        <TableCell component="td">{row.name}</TableCell>
                        <TableCell component="td">{row.email}</TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell
                        component="td"
                        colSpan={2}
                        align={"center"}
                      >{`Data is not found.`}</TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </Grid>
        </Paper>
      </Grid>
    </Grid>
  );
}
