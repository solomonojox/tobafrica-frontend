/* eslint-disable no-unused-vars */
// /* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react/prop-types */
import { useEffect, useRef, useState, useContext } from "react";
import { AppContext } from "../../../../Context/AppContext";
import { useNavigate } from "react-router-dom";
import { Table, TableHead, TableBody, TableRow, TableCell, TablePagination, TableSortLabel } from "@mui/material";
import { Button, TextField, MenuItem, Select } from "@mui/material";
import { Download } from "@mui/icons-material"; // Upload
import * as XLSX from "xlsx";
import { IoSearchOutline } from "react-icons/io5";
import { HiDotsVertical } from "react-icons/hi";
import axios from "axios";

const EventAttendeeTable = ({ attendees }) => {
    const baseUrl = import.meta.env.VITE_API_BASE_URL
    const { formatNumberWithCommas, showOverlay, hideOverlay, getInitials } = useContext(AppContext);
    const navigate = useNavigate()

    const [data, setData] = useState(attendees);
    const token = localStorage.getItem('raasToken');
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("");
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [orderBy, setOrderBy] = useState('createdAt');
    const [order, setOrder] = useState('desc');
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");

    const formatDate = (dateString) => {
        if (!dateString) return "";
        const date = new Date(dateString);
        return date.toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        });
    };

    const parseDate = (dateStr) => {
        if (!dateStr) return null;
        return new Date(dateStr);
    };

    const compareValues = (a, b, orderBy) => {
        if (orderBy === 'createdAt') {
            const dateA = parseDate(a[orderBy]);
            const dateB = parseDate(b[orderBy]);
            if (!dateA || !dateB) return 0;
            return dateA - dateB;
        }

        if (typeof a[orderBy] === 'string') {
            return a[orderBy].localeCompare(b[orderBy]);
        }

        return a[orderBy] - b[orderBy];
    };

    const handleSearch = (e) => {
        setSearch(e.target.value);
        setPage(0);
    };

    const handleFilterChange = (event) => {
        setFilter(event.target.value);
        setPage(0);
    };

    const handleStartDateChange = (e) => {
        setStartDate(e.target.value);
        setPage(0);
    };

    const handleEndDateChange = (e) => {
        setEndDate(e.target.value);
        setPage(0);
    };

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    const handleRequestSort = (property) => {
        const isAsc = orderBy === property && order === 'asc';
        setOrder(isAsc ? 'desc' : 'asc');
        setOrderBy(property);
    };

    // const handleUpload = (event) => {
    //     const file = event.target.files[0];
    //     if (!file) return;

    //     const reader = new FileReader();
    //     reader.onload = (e) => {
    //         const workbook = XLSX.read(e.target.result, { type: "binary" });
    //         const sheetName = workbook.SheetNames[0];
    //         const sheet = workbook.Sheets[sheetName];
    //         const parsedData = XLSX.utils.sheet_to_json(sheet);
    //         setData(parsedData);
    //         setPage(0);
    //     };
    //     reader.readAsBinaryString(file);
    // };

    const handleDownload = () => {
        const worksheet = XLSX.utils.json_to_sheet(filteredData);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "attendee");
        XLSX.writeFile(workbook, "attendee_data.xlsx");
    };

    const isWithinDateRange = (dateStr) => {
        if (!startDate && !endDate) return true;

        const date = new Date(dateStr);
        const start = startDate ? new Date(startDate) : null;
        const end = endDate ? new Date(endDate) : null;

        if (start && end) {
            return date >= start && date <= end;
        } else if (start) {
            return date >= start;
        } else if (end) {
            return date <= end;
        }
        return true;
    };

    const filteredData = data?.filter((row) => {
        return (
            (search === "" ||
                row.name.toLowerCase().includes(search.toLowerCase()) ||
                row.attendeeId.toLowerCase().includes(search.toLowerCase())) &&
            (filter === "" || row.Status === filter) &&
            isWithinDateRange(row.CreatedAt)
        );
    });

    const sortData = (data) => {
        return data?.sort((a, b) => {
            const comparison = compareValues(a, b, orderBy);
            return order === 'desc' ? -comparison : comparison;
        });
    };

    const sortedAndFilteredData = sortData([...filteredData]);
    const paginatedData = sortedAndFilteredData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

    const [viewMore, setViewMore] = useState(false)
    const [rsuId, setRsuId] = useState('')
    const menuRef = useRef(null);
    const handleClickOutside = (e) => {
        if (menuRef.current && !menuRef.current.contains(e.target)) {
            setViewMore(false);
        }
    }
    useEffect(() => {
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        }
    }, []);

    const toggleViewMenu = (id) => {
        setViewMore(!viewMore)
        setRsuId(id)
    }

    const handleView = (id) => {
        navigate(`/viewrsu/${id}`, { state: id });
    };

    return (
        <div style={{ padding: "1px" }}>
            <div className="mt-10 mb-6">
                <h1 className="text-2xl font-semibold">List of event attendees</h1>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }} className="flex-wrap gap-2">
                <div className="flex items-center gap-4 flex-wrap">
                    <div className="relative">
                        <TextField
                            placeholder="Search Attendee"
                            variant="outlined"
                            size="small"
                            value={search}
                            onChange={handleSearch}
                            sx={{
                                borderRadius: "50px",
                                "& .MuiOutlinedInput-root": {
                                    borderRadius: "50px",
                                    paddingLeft: "25px"
                                },
                            }}
                        />
                        <IoSearchOutline className="absolute top-2 left-2 text-2xl text-gray-500" />
                    </div>
                    <TextField
                        type="date"
                        label="Start Date"
                        value={startDate}
                        onChange={handleStartDateChange}
                        size="small"
                        InputLabelProps={{ shrink: true }}
                        sx={{ width: "150px" }}
                    />
                    <TextField
                        type="date"
                        label="End Date"
                        value={endDate}
                        onChange={handleEndDateChange}
                        size="small"
                        InputLabelProps={{ shrink: true }}
                        sx={{ width: "150px" }}
                    />
                </div>
                <div>
                    {/* <Select
                        value={filter}
                        onChange={handleFilterChange}
                        displayEmpty
                        size="small"
                        style={{ marginRight: "10px" }}
                        sx={{ width: "100px" }}
                    >
                        <MenuItem value="">All</MenuItem>
                        <MenuItem value="Approved">Approved</MenuItem>
                        <MenuItem value="Pending Approval">Pending Approval</MenuItem>
                    </Select> */}
                    {/* <Button
                        component="label"
                        startIcon={<Upload />}
                        variant="contained"
                        style={{ marginLeft: "10px", backgroundColor: "#FF8C00" }}
                        sx={{ fontSize: '10px' }}
                    >
                        Upload Data
                        <input type="file" hidden accept=".xlsx, .xls" onChange={handleUpload} />
                    </Button> */}
                    <Button
                        onClick={handleDownload}
                        startIcon={<Download />}
                        variant="contained"
                        style={{ backgroundColor: "darkblue", color: "#fff" }}
                        sx={{ fontSize: '10px' }}
                    >
                        Export Data
                    </Button>
                </div>
            </div>

            <div className="overflow-x-auto pb-10">
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>
                                <TableSortLabel
                                    active={orderBy === 'name'}
                                    direction={orderBy === 'name' ? order : 'asc'}
                                    onClick={() => handleRequestSort('name')}
                                >
                                    <p className="text-sm">Name</p>
                                </TableSortLabel>
                            </TableCell>
                            <TableCell>
                                <TableSortLabel
                                    active={orderBy === 'email'}
                                    direction={orderBy === 'email' ? order : 'asc'}
                                    onClick={() => handleRequestSort('email')}
                                >
                                    <p className="text-sm">Email</p>
                                </TableSortLabel>
                            </TableCell>
                            <TableCell>
                                <TableSortLabel
                                    active={orderBy === 'phone'}
                                    direction={orderBy === 'phone' ? order : 'asc'}
                                    onClick={() => handleRequestSort('phone')}
                                >
                                    <p className="text-sm">Phone</p>
                                </TableSortLabel>
                            </TableCell>
                            <TableCell>
                                <TableSortLabel
                                    active={orderBy === 'noOfTicketsPurchased'}
                                    direction={orderBy === 'noOfTicketsPurchased' ? order : 'asc'}
                                    onClick={() => handleRequestSort('noOfTicketsPurchased')}
                                >
                                    <p className="text-sm">No of Tickets</p>
                                </TableSortLabel>
                            </TableCell>
                            <TableCell>
                                <TableSortLabel
                                    active={orderBy === 'datePurchased'}
                                    direction={orderBy === 'datePurchased' ? order : 'asc'}
                                    onClick={() => handleRequestSort('datePurchased')}
                                >
                                    <p className="text-sm">Date purchased</p>
                                </TableSortLabel>
                            </TableCell>
                            {/* <TableCell><p className="text-sm"></p></TableCell> */}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {paginatedData?.map((row, idx) => (
                            <TableRow key={row.attendeeId}>
                                <TableCell>
                                    <div className="flex items-center gap-2 font-medium">
                                        <div className={`rounded-full h-10 w-10 ${idx % 2 ? 'bg-green-500' : 'bg-blue-500'} flex items-center justify-center text-white font-semibold overflow-hidden`}>
                                            {row.profilePhoto ? (
                                                <img src={row.profilePhoto} alt="user" />
                                            ) : (
                                                getInitials(row.name)
                                            )}
                                        </div>
                                        <div className="w-[100px]">{row.name}</div>
                                    </div>
                                </TableCell>
                                <TableCell>{row.email}</TableCell>
                                <TableCell>{row.phone}</TableCell>
                                <TableCell>{formatNumberWithCommas(row.noOfTicketsPurchased)}</TableCell>
                                <TableCell>{formatDate(row.datePurchased)}</TableCell>
                                {/* <TableCell>
                                    <div className="relative">
                                        <HiDotsVertical className="cursor-pointer" onClick={() => toggleViewMenu(row.attendeeId)} />

                                        {rsuId === row.attendeeId && viewMore && (
                                            <div ref={menuRef} className="px-6 py-2 w-36 flex items-center justify-center border rounded-lg absolute top-4 right-2 bg-white z-20">
                                                <p onClick={() => handleView(row.Id)} className="hover:bg-flushOrange-600 p-2 rounded-lg hover:text-white transition-colors cursor-pointer">View details</p>
                                            </div>
                                        )}
                                    </div>
                                </TableCell> */}
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>

            <TablePagination
                component="div"
                count={filteredData.length}
                page={page}
                onPageChange={handleChangePage}
                rowsPerPage={rowsPerPage}
                onRowsPerPageChange={handleChangeRowsPerPage}
                rowsPerPageOptions={[5, 10, 25, 50]}
            />
        </div>
    );
};

export default EventAttendeeTable;