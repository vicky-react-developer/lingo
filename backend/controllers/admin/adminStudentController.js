const studentService = require("../../services/student.service");
const { User, Part, StudentAccess, sequelize } = require("../../models");

exports.getStudents = async (req, res, next) => {
  try {
    const result = await studentService.getStudents(req.query);
    res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    next(error);
  }
};

exports.assignFaculty = async (req, res, next) => {
  try {
    const { studentId } = req.params;
    const { facultyId } = req.body;

    if (!facultyId) {
      return res.status(400).json({
        success: false,
        message: "Faculty ID is required",
      });
    }

    const assignment = await studentService.assignFaculty(
      studentId,
      facultyId
    );

    return res.status(200).json({
      success: true,
      message: "Faculty assigned successfully",
    });
  } catch (error) {
    next(error);
  }
};

exports.getStudentTaskAccess = async (req, res) => {
    try {
        const { studentId } = req.params;

        const student = await User.findOne({
            where: {
                id: studentId,
                role: "Student"
            },
            attributes: ["id", "name"]
        });

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found."
            });
        }

        const [parts, accessRecords] = await Promise.all([
            Part.findAll({
                attributes: ["id", "title", "sortOrder"],
                order: [["sortOrder", "ASC"]]
            }),
            StudentAccess.findAll({
                where: {
                    userId: studentId,
                    resourceType: "PART"
                },
                attributes: ["resourceId", "isEnabled"]
            })
        ]);

        const accessMap = new Map(
            accessRecords.map(item => [
                Number(item.resourceId),
                Boolean(item.isEnabled)
            ])
        );

        const data = parts.map(part => ({
            id: part.id,
            title: part.title,
            sortOrder: part.sortOrder,
            isEnabled: accessMap.get(Number(part.id)) ?? false
        }));

        return res.status(200).json({
            success: true,
            data
        });
    } catch (error) {
        console.error("getStudentTaskAccess error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch student task access."
        });
    }
};

exports.updateStudentTaskAccess = async (req, res) => {
    const transaction = await sequelize.transaction();

    try {
        const { studentId } = req.params;
        const { enabledPartIds } = req.body;

        if (!Array.isArray(enabledPartIds)) {
            await transaction.rollback();

            return res.status(400).json({
                success: false,
                message: "enabledPartIds must be an array."
            });
        }

        const student = await User.findOne({
            where: {
                id: studentId,
                role: "Student"
            },
            transaction
        });

        if (!student) {
            await transaction.rollback();

            return res.status(404).json({
                success: false,
                message: "Student not found."
            });
        }

        const parts = await Part.findAll({
            attributes: ["id"],
            transaction
        });

        const validPartIds = new Set(parts.map(part => Number(part.id)));

        const selectedIds = [
            ...new Set(enabledPartIds.map(Number))
        ];

        const invalidIds = selectedIds.filter(
            id => !Number.isInteger(id) || !validPartIds.has(id)
        );

        if (invalidIds.length > 0) {
            await transaction.rollback();

            return res.status(400).json({
                success: false,
                message: "One or more Part IDs are invalid.",
                invalidPartIds: invalidIds
            });
        }

        const records = parts.map(part => ({
            userId: Number(studentId),
            resourceId: Number(part.id),
            resourceType: "PART",
            isEnabled: selectedIds.includes(Number(part.id))
        }));

        if (records.length > 0) {
            await StudentAccess.bulkCreate(records, {
                updateOnDuplicate: ["isEnabled"],
                transaction
            });
        }

        await transaction.commit();

        return res.status(200).json({
            success: true,
            message: "Student task access updated successfully."
        });
    } catch (error) {
        await transaction.rollback();

        console.error("updateStudentTaskAccess error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to update student task access."
        });
    }
};


