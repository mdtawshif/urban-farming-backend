class PaginationUtil {

    static getPagination(query) {

        const page =
            Math.max(
                Number(query.page) || 1,
                1
            );

        const limit =
            Math.min(
                Number(query.limit) || 10,
                100
            );

        const skip =
            (page - 1) * limit;

        return {
            page,
            limit,
            skip
        };

    }

    static formatResponse(
        page,
        limit,
        total,
        items
    ) {

        return {
            page,
            limit,
            total,
            totalPages:
                Math.ceil(total / limit),
            items
        };

    }

}

module.exports = PaginationUtil;